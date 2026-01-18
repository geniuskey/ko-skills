import { SkillsMPApiResponseSchema, SkillsMPSkillSchema, type SkillsMPSkill } from '@ko-skills/shared';
import type { Env } from '../types';

const REQUEST_TIMEOUT = 10000; // 10 seconds
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000; // 1 second

async function fetchWithRetry(
  url: string,
  options: RequestInit,
  retries: number = MAX_RETRIES
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!response.ok && retries > 0 && response.status >= 500) {
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY * (MAX_RETRIES - retries + 1)));
      return fetchWithRetry(url, options, retries - 1);
    }

    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (retries > 0) {
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY * (MAX_RETRIES - retries + 1)));
      return fetchWithRetry(url, options, retries - 1);
    }
    throw error;
  }
}

export async function fetchSkillsFromAPI(
  env: Env,
  options: {
    cursor?: string;
    category?: string;
    limit?: number;
  } = {}
): Promise<{ skills: SkillsMPSkill[]; nextCursor: string | null }> {
  const { cursor, category, limit = 100 } = options;

  const url = new URL(env.SKILLSMP_API_URL || 'https://api.skillsmp.com/skills');
  url.searchParams.set('limit', String(limit));
  if (cursor) url.searchParams.set('cursor', cursor);
  if (category) url.searchParams.set('category', category);

  const response = await fetchWithRetry(url.toString(), {
    headers: {
      Authorization: `Bearer ${env.SKILLSMP_API_KEY}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`SkillsMP API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  const parsed = SkillsMPApiResponseSchema.safeParse(data);

  if (!parsed.success) {
    console.error('SkillsMP API response validation error:', parsed.error);
    throw new Error('Invalid API response format');
  }

  return {
    skills: parsed.data.skills,
    nextCursor: parsed.data.nextCursor ?? null,
  };
}

export async function fetchAllSkills(
  env: Env,
  maxPages: number = 10
): Promise<SkillsMPSkill[]> {
  const allSkills: SkillsMPSkill[] = [];
  let cursor: string | undefined;
  let pageCount = 0;

  while (pageCount < maxPages) {
    const { skills, nextCursor } = await fetchSkillsFromAPI(env, { cursor });
    allSkills.push(...skills);

    if (!nextCursor) break;
    cursor = nextCursor;
    pageCount++;
  }

  return allSkills;
}

export async function fetchSkillById(
  env: Env,
  skillId: string
): Promise<SkillsMPSkill | null> {
  const url = new URL(`${env.SKILLSMP_API_URL || 'https://api.skillsmp.com'}/skills/${skillId}`);

  try {
    const response = await fetchWithRetry(url.toString(), {
      headers: {
        Authorization: `Bearer ${env.SKILLSMP_API_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error(`SkillsMP API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const parsed = SkillsMPSkillSchema.safeParse(data);

    if (!parsed.success) {
      console.error('SkillsMP API response validation error:', parsed.error);
      return null;
    }

    return parsed.data;
  } catch (error) {
    console.error(`Failed to fetch skill ${skillId}:`, error);
    return null;
  }
}
