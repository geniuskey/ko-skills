/**
 * Translation Service
 *
 * Uses OpenAI-compatible API to translate skills to Korean.
 * Works with: Ollama, vLLM, OpenAI, Anthropic (via proxy), etc.
 */

import { prisma } from '../db/client';
import type { Skill } from '@ko-skills/shared';

const LLM_API_URL = process.env.LLM_API_URL || 'http://localhost:11434/v1';
const LLM_API_KEY = process.env.LLM_API_KEY || '';
const LLM_MODEL = process.env.LLM_MODEL || 'llama3.1:8b';

interface ChatCompletionMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface ChatCompletionResponse {
  choices: {
    message: {
      content: string;
    };
  }[];
}

interface TranslationResult {
  title_ko: string;
  description_ko: string;
  content_ko: string;
}

const TRANSLATION_SYSTEM_PROMPT = `You are a professional translator specializing in software development and AI/ML content.
Your task is to translate skill documentation from English to Korean.

Guidelines:
- Maintain technical accuracy while making the text natural in Korean
- Keep code blocks, URLs, and technical terms (like API names) unchanged
- Preserve markdown formatting
- Use formal but accessible Korean (합니다/습니다 style)
- Translate comments inside code blocks if they are in English

Respond with a JSON object containing:
{
  "title_ko": "translated title",
  "description_ko": "translated description",
  "content_ko": "translated content (full markdown)"
}`;

/**
 * Call the LLM API for translation
 */
async function callLLM(messages: ChatCompletionMessage[]): Promise<string> {
  const response = await fetch(`${LLM_API_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(LLM_API_KEY ? { 'Authorization': `Bearer ${LLM_API_KEY}` } : {}),
    },
    body: JSON.stringify({
      model: LLM_MODEL,
      messages,
      temperature: 0.3, // Lower temperature for more consistent translations
      max_tokens: 8192,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`LLM API error: ${response.status} - ${error}`);
  }

  const data = (await response.json()) as ChatCompletionResponse;
  return data.choices[0]?.message?.content || '';
}

/**
 * Parse the LLM response as JSON
 */
function parseTranslationResponse(response: string): TranslationResult {
  // Try to extract JSON from the response
  const jsonMatch = response.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('No JSON found in LLM response');
  }

  try {
    return JSON.parse(jsonMatch[0]) as TranslationResult;
  } catch {
    throw new Error('Failed to parse translation JSON');
  }
}

/**
 * Translate a skill's content to Korean
 */
export async function translateContent(
  title: string,
  description: string | null,
  content: string | null
): Promise<TranslationResult> {
  const userPrompt = `Please translate the following skill documentation to Korean:

Title: ${title}

Description:
${description || '(no description)'}

Content:
${content || '(no content)'}

Remember to respond with a JSON object containing title_ko, description_ko, and content_ko.`;

  const response = await callLLM([
    { role: 'system', content: TRANSLATION_SYSTEM_PROMPT },
    { role: 'user', content: userPrompt },
  ]);

  return parseTranslationResponse(response);
}

/**
 * Translate a single skill by ID
 */
export async function translateSkill(skillId: string): Promise<Skill | null> {
  // Get the skill
  const skill = await prisma.skill.findUnique({
    where: { id: skillId },
    include: { tags: true },
  });

  if (!skill) {
    throw new Error(`Skill not found: ${skillId}`);
  }

  // Check if already translated
  if (skill.title_ko && skill.content_ko) {
    console.log(`Skill ${skillId} already translated`);
    return null;
  }

  // Create or update translation job
  await prisma.translationJob.upsert({
    where: { skill_id: skillId },
    create: {
      skill_id: skillId,
      status: 'processing',
      started_at: new Date(),
    },
    update: {
      status: 'processing',
      started_at: new Date(),
      error: null,
    },
  });

  try {
    // Translate
    const translation = await translateContent(
      skill.title,
      skill.description,
      skill.content
    );

    // Update skill with translation
    const updated = await prisma.skill.update({
      where: { id: skillId },
      data: {
        title_ko: translation.title_ko,
        description_ko: translation.description_ko,
        content_ko: translation.content_ko,
        is_korean: true,
      },
      include: { tags: true },
    });

    // Mark job as completed
    await prisma.translationJob.update({
      where: { skill_id: skillId },
      data: {
        status: 'completed',
        completed_at: new Date(),
      },
    });

    return {
      ...updated,
      last_updated_at: updated.last_updated_at?.toISOString() ?? null,
      created_at: updated.created_at.toISOString(),
      updated_at: updated.updated_at.toISOString(),
      tags: updated.tags.map(t => t.tag),
    };
  } catch (error) {
    // Mark job as failed
    await prisma.translationJob.update({
      where: { skill_id: skillId },
      data: {
        status: 'failed',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
    });
    throw error;
  }
}

/**
 * Translate all untranslated skills
 */
export async function translateAllPending(options?: {
  limit?: number;
  delayMs?: number;
}): Promise<{ translated: number; failed: number; skipped: number }> {
  const limit = options?.limit || 10;
  const delayMs = options?.delayMs || 1000;

  // Get untranslated skills
  const skills = await prisma.skill.findMany({
    where: {
      OR: [
        { title_ko: null },
        { content_ko: null },
      ],
      content: { not: null },
    },
    take: limit,
    orderBy: { stars: 'desc' },
  });

  let translated = 0;
  let failed = 0;
  let skipped = 0;

  for (const skill of skills) {
    try {
      const result = await translateSkill(skill.id);
      if (result) {
        translated++;
        console.log(`✅ Translated: ${skill.id}`);
      } else {
        skipped++;
      }

      // Rate limiting
      if (delayMs > 0) {
        await new Promise(resolve => setTimeout(resolve, delayMs));
      }
    } catch (error) {
      failed++;
      console.error(`❌ Failed to translate ${skill.id}:`, error);
    }
  }

  return { translated, failed, skipped };
}

/**
 * Get translation status
 */
export async function getTranslationStatus(): Promise<{
  total: number;
  translated: number;
  pending: number;
  failed: number;
}> {
  const [total, translated, failedJobs] = await Promise.all([
    prisma.skill.count(),
    prisma.skill.count({
      where: {
        title_ko: { not: null },
        content_ko: { not: null },
      },
    }),
    prisma.translationJob.count({
      where: { status: 'failed' },
    }),
  ]);

  return {
    total,
    translated,
    pending: total - translated,
    failed: failedJobs,
  };
}

/**
 * Retry failed translations
 */
export async function retryFailedTranslations(limit = 5): Promise<{
  retried: number;
  succeeded: number;
  failed: number;
}> {
  const failedJobs = await prisma.translationJob.findMany({
    where: { status: 'failed' },
    take: limit,
  });

  let retried = 0;
  let succeeded = 0;
  let failed = 0;

  for (const job of failedJobs) {
    retried++;
    try {
      await translateSkill(job.skill_id);
      succeeded++;
    } catch {
      failed++;
    }
  }

  return { retried, succeeded, failed };
}
