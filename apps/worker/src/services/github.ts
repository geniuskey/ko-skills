import type { Env } from '../types';

const REQUEST_TIMEOUT = 10000; // 10 seconds
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000; // 1 second

const GITHUB_REPO = 'anthropics/skills';
const GITHUB_API_BASE = 'https://api.github.com';

export interface GitHubSkill {
  id: string;
  name: string;
  description: string | null;
  url: string;
  repository: string;
  author: string;
  license: string | null;
  stars: number;
  updatedAt: string | null;
  content: string | null;
}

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

function getGitHubHeaders(env: Env): HeadersInit {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github.v3+json',
    'User-Agent': 'ko-skills-worker',
  };
  if (env.GITHUB_TOKEN) {
    headers['Authorization'] = `Bearer ${env.GITHUB_TOKEN}`;
  }
  return headers;
}

export async function fetchRepoInfo(env: Env): Promise<{ stars: number; updatedAt: string }> {
  const response = await fetchWithRetry(
    `${GITHUB_API_BASE}/repos/${GITHUB_REPO}`,
    { headers: getGitHubHeaders(env) }
  );

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status}`);
  }

  const data = await response.json() as { stargazers_count: number; updated_at: string };
  return {
    stars: data.stargazers_count,
    updatedAt: data.updated_at,
  };
}

export async function fetchSkillList(env: Env): Promise<string[]> {
  const response = await fetchWithRetry(
    `${GITHUB_API_BASE}/repos/${GITHUB_REPO}/contents/skills`,
    { headers: getGitHubHeaders(env) }
  );

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status}`);
  }

  const data = await response.json() as Array<{ name: string; type: string }>;
  return data.filter((item) => item.type === 'dir').map((item) => item.name);
}

export async function fetchSkillContent(env: Env, skillId: string): Promise<string | null> {
  const url = `https://raw.githubusercontent.com/${GITHUB_REPO}/main/skills/${skillId}/SKILL.md`;

  try {
    const response = await fetchWithRetry(url, {
      headers: { 'User-Agent': 'ko-skills-worker' },
    });

    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error(`GitHub raw content error: ${response.status}`);
    }

    return await response.text();
  } catch (error) {
    console.error(`Failed to fetch skill content for ${skillId}:`, error);
    return null;
  }
}

function parseSkillMd(content: string): { name: string; description: string | null } {
  // Parse YAML frontmatter
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);
  if (!frontmatterMatch) {
    return { name: '', description: null };
  }

  const frontmatter = frontmatterMatch[1];
  const nameMatch = frontmatter.match(/name:\s*["']?([^"'\n]+)["']?/);
  const descMatch = frontmatter.match(/description:\s*["']?([^"'\n]+)["']?/);

  return {
    name: nameMatch ? nameMatch[1].trim() : '',
    description: descMatch ? descMatch[1].trim() : null,
  };
}

export async function fetchAllSkillsFromGitHub(env: Env): Promise<GitHubSkill[]> {
  const [repoInfo, skillIds] = await Promise.all([
    fetchRepoInfo(env),
    fetchSkillList(env),
  ]);

  const skills: GitHubSkill[] = [];

  for (const skillId of skillIds) {
    const content = await fetchSkillContent(env, skillId);
    if (!content) continue;

    const { name, description } = parseSkillMd(content);

    skills.push({
      id: skillId,
      name: name || skillId,
      description,
      url: `https://github.com/${GITHUB_REPO}/tree/main/skills/${skillId}`,
      repository: `https://github.com/${GITHUB_REPO}`,
      author: 'Anthropic',
      license: 'Proprietary',
      stars: repoInfo.stars,
      updatedAt: repoInfo.updatedAt,
      content,
    });
  }

  return skills;
}

export async function fetchSkillById(
  env: Env,
  skillId: string
): Promise<GitHubSkill | null> {
  try {
    const [repoInfo, content] = await Promise.all([
      fetchRepoInfo(env),
      fetchSkillContent(env, skillId),
    ]);

    if (!content) return null;

    const { name, description } = parseSkillMd(content);

    return {
      id: skillId,
      name: name || skillId,
      description,
      url: `https://github.com/${GITHUB_REPO}/tree/main/skills/${skillId}`,
      repository: `https://github.com/${GITHUB_REPO}`,
      author: 'Anthropic',
      license: 'Proprietary',
      stars: repoInfo.stars,
      updatedAt: repoInfo.updatedAt,
      content,
    };
  } catch (error) {
    console.error(`Failed to fetch skill ${skillId}:`, error);
    return null;
  }
}
