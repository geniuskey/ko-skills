import type { Env } from '../types';

const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';
const MODEL = 'claude-sonnet-4-20250514';

interface TranslationResult {
  title_ko: string;
  description_ko: string | null;
  content_ko: string;
}

const SYSTEM_PROMPT = `You are a professional translator specializing in technical documentation.
Translate the given Claude skill documentation from English to Korean.

Guidelines:
- Maintain all markdown formatting (headers, code blocks, lists, etc.)
- Keep code examples in English (do not translate code)
- Translate technical terms appropriately, keeping commonly used English terms when necessary
- Preserve the original structure and formatting
- Use natural, fluent Korean that reads well for Korean developers
- Keep URLs, file paths, and command examples unchanged`;

const USER_PROMPT_TEMPLATE = `Translate this Claude skill documentation to Korean.

Title: {title}

Description: {description}

Content (SKILL.md):
{content}

Respond in JSON format:
{
  "title_ko": "translated title",
  "description_ko": "translated description or null if no description",
  "content_ko": "translated full content in markdown"
}`;

export async function translateSkill(
  env: Env,
  skill: { title: string; description: string | null; content: string }
): Promise<TranslationResult | null> {
  if (!env.ANTHROPIC_API_KEY) {
    console.error('ANTHROPIC_API_KEY is not set');
    return null;
  }

  const userPrompt = USER_PROMPT_TEMPLATE
    .replace('{title}', skill.title)
    .replace('{description}', skill.description || '(no description)')
    .replace('{content}', skill.content);

  try {
    const response = await fetch(ANTHROPIC_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 8192,
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: 'user',
            content: userPrompt,
          },
        ],
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Anthropic API error:', response.status, error);
      return null;
    }

    const data = await response.json() as {
      content: Array<{ type: string; text: string }>;
    };

    const textContent = data.content.find((c) => c.type === 'text');
    if (!textContent) {
      console.error('No text content in response');
      return null;
    }

    // Extract JSON from response (handle potential markdown code blocks)
    let jsonStr = textContent.text;
    const jsonMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (jsonMatch) {
      jsonStr = jsonMatch[1];
    }

    const result = JSON.parse(jsonStr.trim()) as TranslationResult;
    return result;
  } catch (error) {
    console.error('Translation error:', error);
    return null;
  }
}

export async function translateAllUntranslated(
  env: Env
): Promise<{ translated: number; failed: number; skipped: number }> {
  // Get skills that have English content but no Korean content
  const { results } = await env.DB.prepare(
    `SELECT id, title, description, content
     FROM skills
     WHERE content IS NOT NULL
       AND content != ''
       AND (content_ko IS NULL OR content_ko = '')`
  ).all<{ id: string; title: string; description: string | null; content: string }>();

  if (!results || results.length === 0) {
    console.log('No skills to translate');
    return { translated: 0, failed: 0, skipped: 0 };
  }

  console.log(`Found ${results.length} skills to translate`);

  let translated = 0;
  let failed = 0;
  let skipped = 0;

  for (const skill of results) {
    console.log(`Translating: ${skill.id}`);

    const result = await translateSkill(env, {
      title: skill.title,
      description: skill.description,
      content: skill.content,
    });

    if (!result) {
      console.error(`Failed to translate: ${skill.id}`);
      failed++;
      continue;
    }

    // Update the skill with Korean translations
    await env.DB.prepare(
      `UPDATE skills SET
        title_ko = ?,
        description_ko = ?,
        content_ko = ?,
        updated_at = datetime('now')
      WHERE id = ?`
    )
      .bind(
        result.title_ko,
        result.description_ko,
        result.content_ko,
        skill.id
      )
      .run();

    translated++;
    console.log(`Translated: ${skill.id}`);

    // Add a small delay to avoid rate limiting
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  console.log(`Translation complete: ${translated} translated, ${failed} failed, ${skipped} skipped`);
  return { translated, failed, skipped };
}

export async function translateSingleSkill(
  env: Env,
  skillId: string
): Promise<{ success: boolean; error?: string }> {
  const skill = await env.DB.prepare(
    `SELECT id, title, description, content, content_ko
     FROM skills WHERE id = ?`
  )
    .bind(skillId)
    .first<{ id: string; title: string; description: string | null; content: string | null; content_ko: string | null }>();

  if (!skill) {
    return { success: false, error: 'Skill not found' };
  }

  if (!skill.content) {
    return { success: false, error: 'No English content to translate' };
  }

  const result = await translateSkill(env, {
    title: skill.title,
    description: skill.description,
    content: skill.content,
  });

  if (!result) {
    return { success: false, error: 'Translation failed' };
  }

  await env.DB.prepare(
    `UPDATE skills SET
      title_ko = ?,
      description_ko = ?,
      content_ko = ?,
      updated_at = datetime('now')
    WHERE id = ?`
  )
    .bind(
      result.title_ko,
      result.description_ko,
      result.content_ko,
      skill.id
    )
    .run();

  return { success: true };
}
