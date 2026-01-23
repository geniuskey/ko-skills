/**
 * Dynamic Data Provider
 *
 * Uses SQLite (via Prisma) for data storage.
 * Used for self-hosted intranet deployments.
 */

import type { Skill, SkillListResponse, SkillDetailResponse, BookmarkListResponse } from '@ko-skills/shared';
import type { DataProvider, SkillsParams, RepoInfo, TagInfo, SearchResult, ExternalRepo } from './types';
import { prisma } from '../db/client';

// Helper to convert Prisma Skill to API Skill type
function toApiSkill(skill: {
  id: string;
  title: string;
  title_ko: string | null;
  description: string | null;
  description_ko: string | null;
  content: string | null;
  content_ko: string | null;
  source_url: string;
  repo_url: string | null;
  author: string | null;
  license: string | null;
  stars: number;
  last_updated_at: Date | null;
  language_declared: string | null;
  is_korean: boolean;
  content_hash: string | null;
  created_at: Date;
  updated_at: Date;
  tags?: { tag: string }[];
}): Skill {
  return {
    id: skill.id,
    title: skill.title,
    title_ko: skill.title_ko,
    description: skill.description,
    description_ko: skill.description_ko,
    content: skill.content,
    content_ko: skill.content_ko,
    source_url: skill.source_url,
    repo_url: skill.repo_url,
    author: skill.author,
    license: skill.license,
    stars: skill.stars,
    last_updated_at: skill.last_updated_at?.toISOString() ?? null,
    language_declared: skill.language_declared,
    is_korean: skill.is_korean,
    content_hash: skill.content_hash,
    created_at: skill.created_at.toISOString(),
    updated_at: skill.updated_at.toISOString(),
    tags: skill.tags?.map(t => t.tag) ?? [],
  };
}

export const dynamicProvider: DataProvider = {
  async getSkills(params: SkillsParams = {}): Promise<SkillListResponse> {
    const page = params.page || 1;
    const limit = params.limit || 20;
    const skip = (page - 1) * limit;

    // Build where clause
    const where: {
      is_korean?: boolean;
      repo_url?: { contains: string };
      tags?: { some: { tag: { in: string[] } } };
    } = {};

    if (params.lang === 'ko') {
      where.is_korean = true;
    }

    if (params.repo) {
      where.repo_url = { contains: params.repo };
    }

    if (params.tags && params.tags.length > 0) {
      where.tags = { some: { tag: { in: params.tags } } };
    }

    // Build orderBy
    const orderBy: { stars?: 'desc'; updated_at?: 'desc' } =
      params.sort === 'recent' ? { updated_at: 'desc' } : { stars: 'desc' };

    // Get total count
    const total = await prisma.skill.count({ where });

    // Get skills
    const skills = await prisma.skill.findMany({
      where,
      orderBy,
      skip,
      take: limit,
      include: { tags: true },
    });

    return {
      data: skills.map(toApiSkill),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  },

  async getSkillById(id: string): Promise<SkillDetailResponse> {
    const skill = await prisma.skill.findUnique({
      where: { id },
      include: {
        tags: true,
        bookmarks: { where: { user_id: 'default' } },
        notes: { where: { user_id: 'default' }, orderBy: { created_at: 'desc' } },
      },
    });

    if (!skill) {
      throw new Error(`Skill not found: ${id}`);
    }

    return {
      data: {
        ...toApiSkill(skill),
        isBookmarked: skill.bookmarks.length > 0,
        notes: skill.notes.map((n: { id: number; skill_id: string; note: string; created_at: Date; updated_at: Date }) => ({
          id: n.id,
          skill_id: n.skill_id,
          note: n.note,
          created_at: n.created_at.toISOString(),
          updated_at: n.updated_at.toISOString(),
        })),
      },
    };
  },

  async searchSkills(query: string, page = 1, limit = 20): Promise<SearchResult> {
    const skip = (page - 1) * limit;
    const searchTerm = query.toLowerCase();

    // SQLite doesn't have great full-text search, so we use LIKE
    const where = {
      OR: [
        { title: { contains: searchTerm } },
        { title_ko: { contains: searchTerm } },
        { description: { contains: searchTerm } },
        { description_ko: { contains: searchTerm } },
        { author: { contains: searchTerm } },
        { id: { contains: searchTerm } },
      ],
    };

    const total = await prisma.skill.count({ where });

    const skills = await prisma.skill.findMany({
      where,
      orderBy: { stars: 'desc' },
      skip,
      take: limit,
      include: { tags: true },
    });

    return {
      data: skills.map(toApiSkill),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      query,
    };
  },

  async getRelatedSkills(skillId: string, tags: string[], limit = 4): Promise<Skill[]> {
    if (tags.length === 0) return [];

    // Find skills with matching tags, excluding the current skill
    const skills = await prisma.skill.findMany({
      where: {
        id: { not: skillId },
        tags: { some: { tag: { in: tags } } },
      },
      include: { tags: true },
      orderBy: { stars: 'desc' },
      take: limit * 2, // Get more to allow for scoring
    });

    // Score by number of matching tags
    const scored = skills.map(skill => {
      const skillTags = skill.tags.map(t => t.tag);
      const matchCount = tags.filter(tag => skillTags.includes(tag)).length;
      return { skill, score: matchCount };
    });

    // Sort by match count, then by stars
    scored.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.skill.stars - a.skill.stars;
    });

    return scored.slice(0, limit).map(item => toApiSkill(item.skill));
  },

  async getAdjacentSkills(skillId: string, sort: 'stars' | 'recent' = 'stars'): Promise<{ prev: Skill | null; next: Skill | null }> {
    const orderBy = sort === 'recent' ? { updated_at: 'desc' as const } : { stars: 'desc' as const };

    const allSkills = await prisma.skill.findMany({
      orderBy,
      select: { id: true },
    });

    const currentIndex = allSkills.findIndex(s => s.id === skillId);
    if (currentIndex === -1) {
      return { prev: null, next: null };
    }

    const prevId = currentIndex > 0 ? allSkills[currentIndex - 1].id : null;
    const nextId = currentIndex < allSkills.length - 1 ? allSkills[currentIndex + 1].id : null;

    const [prev, next] = await Promise.all([
      prevId ? prisma.skill.findUnique({ where: { id: prevId }, include: { tags: true } }) : null,
      nextId ? prisma.skill.findUnique({ where: { id: nextId }, include: { tags: true } }) : null,
    ]);

    return {
      prev: prev ? toApiSkill(prev) : null,
      next: next ? toApiSkill(next) : null,
    };
  },

  async getRepos(): Promise<{ data: RepoInfo[] }> {
    // Group skills by repo_url and count
    const skills = await prisma.skill.findMany({
      where: { repo_url: { not: null } },
      select: { repo_url: true, stars: true },
    });

    const repoMap = new Map<string, { count: number; totalStars: number }>();

    for (const skill of skills) {
      if (!skill.repo_url) continue;

      const existing = repoMap.get(skill.repo_url) || { count: 0, totalStars: 0 };
      repoMap.set(skill.repo_url, {
        count: existing.count + 1,
        totalStars: existing.totalStars + skill.stars,
      });
    }

    const repos: RepoInfo[] = Array.from(repoMap.entries()).map(([url, data]) => {
      // Extract repo name from URL (e.g., "https://github.com/owner/repo" -> "owner/repo")
      const match = url.match(/github\.com\/([^/]+\/[^/]+)/);
      const repoName = match ? match[1] : url;

      return {
        repo_url: url,
        repo_name: repoName,
        skill_count: data.count,
        total_stars: data.totalStars,
      };
    });

    // Sort by skill count descending
    repos.sort((a, b) => b.skill_count - a.skill_count);

    return { data: repos };
  },

  async getTags(): Promise<{ data: TagInfo[] }> {
    const tagCounts = await prisma.skillTag.groupBy({
      by: ['tag'],
      _count: { tag: true },
      orderBy: { _count: { tag: 'desc' } },
    });

    return {
      data: tagCounts.map(t => ({
        name: t.tag,
        count: t._count.tag,
      })),
    };
  },

  async getBookmarks(): Promise<BookmarkListResponse> {
    const bookmarks = await prisma.bookmark.findMany({
      where: { user_id: 'default' },
      include: { skill: { include: { tags: true } } },
      orderBy: { created_at: 'desc' },
    });

    return {
      data: bookmarks.map(b => ({
        skill_id: b.skill_id,
        created_at: b.created_at.toISOString(),
        skill: toApiSkill(b.skill),
      })),
    };
  },

  // CRUD operations
  async addSkill(skill: Partial<Skill>): Promise<Skill | null> {
    if (!skill.id || !skill.title || !skill.source_url) {
      return null;
    }

    const created = await prisma.skill.create({
      data: {
        id: skill.id,
        title: skill.title,
        title_ko: skill.title_ko ?? null,
        description: skill.description ?? null,
        description_ko: skill.description_ko ?? null,
        content: skill.content ?? null,
        content_ko: skill.content_ko ?? null,
        source_url: skill.source_url,
        repo_url: skill.repo_url ?? null,
        author: skill.author ?? null,
        license: skill.license ?? null,
        stars: skill.stars ?? 0,
        last_updated_at: skill.last_updated_at ? new Date(skill.last_updated_at) : null,
        language_declared: skill.language_declared ?? null,
        is_korean: skill.is_korean ?? false,
        content_hash: skill.content_hash ?? null,
        tags: skill.tags
          ? { create: skill.tags.map(tag => ({ tag })) }
          : undefined,
      },
      include: { tags: true },
    });

    return toApiSkill(created);
  },

  async updateSkill(id: string, skill: Partial<Skill>): Promise<Skill | null> {
    // If tags are provided, update them
    if (skill.tags) {
      await prisma.skillTag.deleteMany({ where: { skill_id: id } });
      await prisma.skillTag.createMany({
        data: skill.tags.map(tag => ({ skill_id: id, tag })),
      });
    }

    const updated = await prisma.skill.update({
      where: { id },
      data: {
        title: skill.title,
        title_ko: skill.title_ko,
        description: skill.description,
        description_ko: skill.description_ko,
        content: skill.content,
        content_ko: skill.content_ko,
        source_url: skill.source_url,
        repo_url: skill.repo_url,
        author: skill.author,
        license: skill.license,
        stars: skill.stars,
        last_updated_at: skill.last_updated_at ? new Date(skill.last_updated_at) : undefined,
        language_declared: skill.language_declared,
        is_korean: skill.is_korean,
        content_hash: skill.content_hash,
      },
      include: { tags: true },
    });

    return toApiSkill(updated);
  },

  async deleteSkill(id: string): Promise<boolean> {
    await prisma.skill.delete({ where: { id } });
    return true;
  },

  // External repo management
  async getExternalRepos(): Promise<ExternalRepo[]> {
    const repos = await prisma.externalRepo.findMany({
      orderBy: { created_at: 'desc' },
    });

    return repos.map(r => ({
      id: r.id,
      repo_url: r.repo_url,
      repo_name: r.repo_name,
      submitted_by: r.submitted_by,
      status: r.status as 'pending' | 'active' | 'error',
      last_synced_at: r.last_synced_at?.toISOString() ?? null,
      error_message: r.error_message,
      created_at: r.created_at.toISOString(),
      updated_at: r.updated_at.toISOString(),
    }));
  },

  async addExternalRepo(repoUrl: string, submittedBy?: string): Promise<ExternalRepo | null> {
    // Extract repo name from URL
    const match = repoUrl.match(/github\.com\/([^/]+\/[^/]+)/);
    if (!match) return null;

    const repoName = match[1].replace(/\.git$/, '');

    const repo = await prisma.externalRepo.create({
      data: {
        repo_url: repoUrl,
        repo_name: repoName,
        submitted_by: submittedBy ?? null,
        status: 'pending',
      },
    });

    return {
      id: repo.id,
      repo_url: repo.repo_url,
      repo_name: repo.repo_name,
      submitted_by: repo.submitted_by,
      status: repo.status as 'pending' | 'active' | 'error',
      last_synced_at: repo.last_synced_at?.toISOString() ?? null,
      error_message: repo.error_message,
      created_at: repo.created_at.toISOString(),
      updated_at: repo.updated_at.toISOString(),
    };
  },

  async removeExternalRepo(id: number): Promise<boolean> {
    // Also remove all skills from this repo
    await prisma.skill.deleteMany({ where: { external_repo_id: id } });
    await prisma.externalRepo.delete({ where: { id } });
    return true;
  },

  async syncExternalRepo(_id: number): Promise<{ success: boolean; skillsAdded: number }> {
    // This will be implemented by the GitHub service
    // For now, return a placeholder
    throw new Error('syncExternalRepo should be called via the GitHub service');
  },
};
