/**
 * GitHub Service
 *
 * Fetches and parses SKILL.md files from GitHub repositories.
 */

import { prisma } from '../db/client';
import { createHash } from 'crypto';

const GITHUB_TOKEN = process.env.GITHUB_TOKEN || '';
const GITHUB_API_BASE = 'https://api.github.com';

interface GitHubContent {
  name: string;
  path: string;
  type: 'file' | 'dir';
  download_url: string | null;
  sha: string;
}

interface SkillFrontmatter {
  name?: string;
  title?: string;
  description?: string;
  author?: string;
  version?: string;
  tags?: string[];
  license?: string;
}

interface ParsedSkill {
  id: string;
  title: string;
  description: string | null;
  content: string;
  author: string | null;
  tags: string[];
  license: string | null;
  contentHash: string;
  sourceUrl: string;
}

/**
 * Make an authenticated request to GitHub API
 */
async function githubFetch(url: string): Promise<Response> {
  const headers: HeadersInit = {
    'Accept': 'application/vnd.github.v3+json',
    'User-Agent': 'ko-skills-bot',
  };

  if (GITHUB_TOKEN) {
    headers['Authorization'] = `Bearer ${GITHUB_TOKEN}`;
  }

  const response = await fetch(url, { headers });

  if (!response.ok) {
    if (response.status === 403) {
      const remaining = response.headers.get('x-ratelimit-remaining');
      if (remaining === '0') {
        throw new Error('GitHub API rate limit exceeded');
      }
    }
    throw new Error(`GitHub API error: ${response.status}`);
  }

  return response;
}

/**
 * Parse YAML frontmatter from markdown content
 */
function parseFrontmatter(content: string): { frontmatter: SkillFrontmatter; body: string } {
  const frontmatterMatch = content.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);

  if (!frontmatterMatch) {
    return { frontmatter: {}, body: content };
  }

  const yamlContent = frontmatterMatch[1];
  const body = frontmatterMatch[2];

  // Simple YAML parser for common fields
  const frontmatter: SkillFrontmatter = {};
  const lines = yamlContent.split('\n');

  for (const line of lines) {
    const match = line.match(/^(\w+):\s*(.*)$/);
    if (match) {
      const [, key, value] = match;
      const trimmedValue = value.trim().replace(/^["']|["']$/g, '');

      switch (key.toLowerCase()) {
        case 'name':
        case 'title':
          frontmatter.title = trimmedValue;
          break;
        case 'description':
          frontmatter.description = trimmedValue;
          break;
        case 'author':
          frontmatter.author = trimmedValue;
          break;
        case 'version':
          frontmatter.version = trimmedValue;
          break;
        case 'license':
          frontmatter.license = trimmedValue;
          break;
        case 'tags':
          // Handle array format: tags: [tag1, tag2] or tags: tag1, tag2
          if (trimmedValue.startsWith('[')) {
            frontmatter.tags = trimmedValue
              .slice(1, -1)
              .split(',')
              .map(t => t.trim().replace(/^["']|["']$/g, ''));
          } else {
            frontmatter.tags = trimmedValue.split(',').map(t => t.trim());
          }
          break;
      }
    }
  }

  return { frontmatter, body };
}

/**
 * Generate a content hash for change detection
 */
function generateContentHash(content: string): string {
  return createHash('sha256').update(content).digest('hex').slice(0, 16);
}

/**
 * Generate a unique skill ID from repo and path
 */
function generateSkillId(repoName: string, skillPath: string): string {
  // e.g., "anthropics/skills" + "skills/code-review/SKILL.md" -> "anthropics-code-review"
  const pathParts = skillPath.split('/');
  const skillName = pathParts[pathParts.length - 2] || pathParts[pathParts.length - 1].replace('.md', '');

  const repoPrefix = repoName.split('/')[0];
  return `${repoPrefix}-${skillName}`.toLowerCase().replace(/[^a-z0-9-]/g, '-');
}

/**
 * Fetch and parse a single SKILL.md file
 */
async function fetchSkillFile(
  repoName: string,
  filePath: string,
  downloadUrl: string
): Promise<ParsedSkill> {
  const response = await githubFetch(downloadUrl);
  const content = await response.text();

  const { frontmatter, body } = parseFrontmatter(content);

  const id = generateSkillId(repoName, filePath);
  const title = frontmatter.title || filePath.split('/').slice(-2, -1)[0] || id;

  return {
    id,
    title,
    description: frontmatter.description || null,
    content: body,
    author: frontmatter.author || repoName.split('/')[0],
    tags: frontmatter.tags || [],
    license: frontmatter.license || null,
    contentHash: generateContentHash(content),
    sourceUrl: `https://github.com/${repoName}/blob/main/${filePath}`,
  };
}

/**
 * Find all SKILL.md files in a repository
 */
async function findSkillFiles(repoName: string, path = ''): Promise<string[]> {
  const url = `${GITHUB_API_BASE}/repos/${repoName}/contents/${path}`;
  const response = await githubFetch(url);
  const contents = (await response.json()) as GitHubContent[];

  const skillFiles: string[] = [];

  for (const item of contents) {
    if (item.type === 'file' && item.name.toLowerCase() === 'skill.md') {
      skillFiles.push(item.path);
    } else if (item.type === 'dir' && !item.name.startsWith('.')) {
      // Recursively search directories (limit depth to avoid too many API calls)
      const depth = path.split('/').filter(Boolean).length;
      if (depth < 3) {
        const subFiles = await findSkillFiles(repoName, item.path);
        skillFiles.push(...subFiles);
      }
    }
  }

  return skillFiles;
}

/**
 * Fetch all skills from a GitHub repository
 */
export async function fetchSkillsFromRepo(repoUrl: string): Promise<ParsedSkill[]> {
  // Extract repo name from URL
  const match = repoUrl.match(/github\.com\/([^/]+\/[^/]+)/);
  if (!match) {
    throw new Error('Invalid GitHub repository URL');
  }

  const repoName = match[1].replace(/\.git$/, '');

  // Find all SKILL.md files
  const skillFiles = await findSkillFiles(repoName);

  if (skillFiles.length === 0) {
    console.log(`No SKILL.md files found in ${repoName}`);
    return [];
  }

  console.log(`Found ${skillFiles.length} SKILL.md files in ${repoName}`);

  // Fetch each skill file
  const skills: ParsedSkill[] = [];

  for (const filePath of skillFiles) {
    try {
      const downloadUrl = `https://raw.githubusercontent.com/${repoName}/main/${filePath}`;
      const skill = await fetchSkillFile(repoName, filePath, downloadUrl);
      skills.push(skill);
      console.log(`  ✓ Parsed: ${skill.title}`);
    } catch (error) {
      console.error(`  ✗ Failed to fetch ${filePath}:`, error);
    }
  }

  return skills;
}

/**
 * Sync skills from an external repository
 */
export async function syncExternalRepo(repoId: number): Promise<{
  success: boolean;
  skillsAdded: number;
  skillsUpdated: number;
  errors: string[];
}> {
  const repo = await prisma.externalRepo.findUnique({
    where: { id: repoId },
  });

  if (!repo) {
    throw new Error(`External repo not found: ${repoId}`);
  }

  const errors: string[] = [];
  let skillsAdded = 0;
  let skillsUpdated = 0;

  try {
    // Update repo status
    await prisma.externalRepo.update({
      where: { id: repoId },
      data: { status: 'pending' },
    });

    // Fetch skills from repo
    const skills = await fetchSkillsFromRepo(repo.repo_url);

    // Upsert skills into database
    for (const skill of skills) {
      try {
        const existing = await prisma.skill.findUnique({
          where: { id: skill.id },
        });

        if (existing) {
          // Check if content changed
          if (existing.content_hash !== skill.contentHash) {
            await prisma.skill.update({
              where: { id: skill.id },
              data: {
                title: skill.title,
                description: skill.description,
                content: skill.content,
                author: skill.author,
                license: skill.license,
                content_hash: skill.contentHash,
                source_url: skill.sourceUrl,
                repo_url: repo.repo_url,
                external_repo_id: repoId,
              },
            });
            skillsUpdated++;
          }
        } else {
          // Create new skill
          await prisma.skill.create({
            data: {
              id: skill.id,
              title: skill.title,
              description: skill.description,
              content: skill.content,
              author: skill.author,
              license: skill.license,
              content_hash: skill.contentHash,
              source_url: skill.sourceUrl,
              repo_url: repo.repo_url,
              is_korean: false,
              external_repo_id: repoId,
              tags: skill.tags.length > 0
                ? { create: skill.tags.map(tag => ({ tag })) }
                : undefined,
            },
          });
          skillsAdded++;
        }
      } catch (error) {
        const msg = `Failed to save skill ${skill.id}: ${error instanceof Error ? error.message : 'Unknown error'}`;
        errors.push(msg);
        console.error(msg);
      }
    }

    // Update repo status
    await prisma.externalRepo.update({
      where: { id: repoId },
      data: {
        status: 'active',
        last_synced_at: new Date(),
        error_message: errors.length > 0 ? errors.join('; ') : null,
      },
    });

    return {
      success: true,
      skillsAdded,
      skillsUpdated,
      errors,
    };
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown error';

    // Update repo status with error
    await prisma.externalRepo.update({
      where: { id: repoId },
      data: {
        status: 'error',
        error_message: errorMsg,
      },
    });

    return {
      success: false,
      skillsAdded,
      skillsUpdated,
      errors: [errorMsg, ...errors],
    };
  }
}

/**
 * Validate a GitHub repository URL and check if it has SKILL.md files
 */
export async function validateRepoUrl(repoUrl: string): Promise<{
  valid: boolean;
  repoName: string | null;
  skillCount: number;
  error: string | null;
}> {
  try {
    const match = repoUrl.match(/github\.com\/([^/]+\/[^/]+)/);
    if (!match) {
      return {
        valid: false,
        repoName: null,
        skillCount: 0,
        error: 'Invalid GitHub repository URL format',
      };
    }

    const repoName = match[1].replace(/\.git$/, '');

    // Check if repo exists
    const repoResponse = await githubFetch(`${GITHUB_API_BASE}/repos/${repoName}`);
    if (!repoResponse.ok) {
      return {
        valid: false,
        repoName,
        skillCount: 0,
        error: 'Repository not found or not accessible',
      };
    }

    // Find SKILL.md files
    const skillFiles = await findSkillFiles(repoName);

    if (skillFiles.length === 0) {
      return {
        valid: false,
        repoName,
        skillCount: 0,
        error: 'No SKILL.md files found in repository',
      };
    }

    return {
      valid: true,
      repoName,
      skillCount: skillFiles.length,
      error: null,
    };
  } catch (error) {
    return {
      valid: false,
      repoName: null,
      skillCount: 0,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
