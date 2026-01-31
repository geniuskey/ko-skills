/**
 * Static Data Provider
 *
 * Loads data from pre-generated JSON files in /public/data/
 * Used for static hosting (Vercel, Cloudflare Pages, GitHub Pages)
 */

import type { Skill, SkillListResponse, SkillDetailResponse, BookmarkListResponse } from '@ko-skills/shared';
import type { DataProvider, SkillsParams, RepoInfo, TagInfo, SearchResult } from './types';
import { getBookmarks as getLocalBookmarks } from '../bookmarks';

// Cache for skills data
let skillsCache: Skill[] | null = null;
const skillDetailsCache: Map<number, SkillDetailResponse['data']> = new Map();
let tagsCache: TagInfo[] | null = null;

async function fetchJSON<T>(path: string): Promise<T> {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${path}: ${response.status}`);
  }
  return response.json();
}

async function loadSkills(): Promise<Skill[]> {
  if (skillsCache) return skillsCache;

  const result = await fetchJSON<SkillListResponse>('/data/skills.json');
  skillsCache = result.data;
  return skillsCache;
}

export const staticProvider: DataProvider = {
  async getSkills(params: SkillsParams = {}): Promise<SkillListResponse> {
    let skills = await loadSkills();

    // Filter by language (all skills are Korean in this static version)
    if (params.lang === 'ko') {
      skills = skills.filter(s => s.is_korean);
    }

    // Filter by repo (params.repo is repo_name like "n8n-io/n8n")
    if (params.repo) {
      skills = skills.filter(s => s.repo_url?.includes(params.repo!));
    }

    // Filter by tags (OR logic - skill must have at least one selected tag)
    if (params.tags && params.tags.length > 0) {
      skills = skills.filter(s => {
        const skillTags = (s as Skill & { tags?: string[] }).tags || [];
        return params.tags!.some(tag => skillTags.includes(tag));
      });
    }

    // Sort
    if (params.sort === 'stars') {
      skills = [...skills].sort((a, b) => b.stars - a.stars);
    } else if (params.sort === 'recent') {
      skills = [...skills].sort((a, b) =>
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
      );
    }

    // Pagination
    const page = params.page || 1;
    const limit = params.limit || 20;
    const start = (page - 1) * limit;
    const paginatedSkills = skills.slice(start, start + limit);

    return {
      data: paginatedSkills,
      pagination: {
        page,
        limit,
        total: skills.length,
        totalPages: Math.ceil(skills.length / limit),
      },
    };
  },

  async getSkillById(id: string | number): Promise<SkillDetailResponse> {
    const numId = typeof id === 'string' ? parseInt(id, 10) : id;

    // Check cache first
    if (skillDetailsCache.has(numId)) {
      return { data: skillDetailsCache.get(numId)! };
    }

    try {
      const result = await fetchJSON<SkillDetailResponse>(`/data/skills/${numId}.json`);
      skillDetailsCache.set(numId, result.data);
      return result;
    } catch {
      throw new Error(`Skill not found: ${id}`);
    }
  },

  async searchSkills(q: string, page = 1, limit = 20): Promise<SearchResult> {
    const skills = await loadSkills();
    const query = q.toLowerCase().trim();
    const queryTokens = query.split(/\s+/).filter(t => t.length > 0);

    // Score and filter skills
    const scored = skills.map(skill => {
      const title = (skill.title || '').toLowerCase();
      const titleKo = (skill.title_ko || '').toLowerCase();
      const desc = (skill.description || '').toLowerCase();
      const descKo = (skill.description_ko || '').toLowerCase();
      const author = (skill.author || '').toLowerCase();
      const slug = ((skill as Skill & { slug?: string }).slug || '').toLowerCase();
      const tags = ((skill as Skill & { tags?: string[] }).tags || []).map(t => t.toLowerCase());

      let score = 0;

      // Check each token
      for (const token of queryTokens) {
        // Exact title match (highest priority)
        if (titleKo === token || title === token) score += 100;
        // Title starts with query
        else if (titleKo.startsWith(token) || title.startsWith(token)) score += 50;
        // Title contains query
        else if (titleKo.includes(token) || title.includes(token)) score += 30;
        // Tag exact match
        else if (tags.includes(token)) score += 25;
        // Author match
        else if (author.includes(token)) score += 20;
        // Slug match
        else if (slug.includes(token)) score += 15;
        // Description match
        else if (descKo.includes(token) || desc.includes(token)) score += 10;
        // Tag partial match
        else if (tags.some(t => t.includes(token))) score += 5;
      }

      return { skill, score };
    });

    // Filter out zero scores and sort by score (desc), then by stars (desc)
    const filtered = scored
      .filter(item => item.score > 0)
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return b.skill.stars - a.skill.stars;
      })
      .map(item => item.skill);

    const start = (page - 1) * limit;
    const paginatedSkills = filtered.slice(start, start + limit);

    return {
      data: paginatedSkills,
      pagination: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
      query: q,
    };
  },

  async getRelatedSkills(skillId: string | number, tags: string[], limit = 4): Promise<Skill[]> {
    const skills = await loadSkills();
    const numId = typeof skillId === 'string' ? parseInt(skillId, 10) : skillId;

    // Score each skill by number of matching tags
    const scored = skills
      .filter(s => s.id !== numId)
      .map(s => {
        const skillTags = (s as Skill & { tags?: string[] }).tags || [];
        const matchCount = tags.filter(tag => skillTags.includes(tag)).length;
        return { skill: s, score: matchCount };
      })
      .filter(item => item.score > 0)
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return b.skill.stars - a.skill.stars;
      });

    return scored.slice(0, limit).map(item => item.skill);
  },

  async getAdjacentSkills(skillId: string | number, sort: 'stars' | 'recent' = 'stars'): Promise<{ prev: Skill | null; next: Skill | null }> {
    let skills = await loadSkills();
    const numId = typeof skillId === 'string' ? parseInt(skillId, 10) : skillId;

    if (sort === 'stars') {
      skills = [...skills].sort((a, b) => b.stars - a.stars);
    } else {
      skills = [...skills].sort((a, b) =>
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
      );
    }

    const currentIndex = skills.findIndex(s => s.id === numId);
    if (currentIndex === -1) {
      return { prev: null, next: null };
    }

    return {
      prev: currentIndex > 0 ? skills[currentIndex - 1] : null,
      next: currentIndex < skills.length - 1 ? skills[currentIndex + 1] : null,
    };
  },

  async getRepos(): Promise<{ data: RepoInfo[] }> {
    return fetchJSON<{ data: RepoInfo[] }>('/data/repos.json');
  },

  async getTags(): Promise<{ data: TagInfo[] }> {
    if (tagsCache) {
      return { data: tagsCache };
    }
    const result = await fetchJSON<{ data: TagInfo[] }>('/data/tags.json');
    tagsCache = result.data;
    return result;
  },

  async getBookmarks(): Promise<BookmarkListResponse> {
    const bookmarks = getLocalBookmarks();
    const skills = await loadSkills();

    const bookmarkedSkills = bookmarks
      .map(b => {
        const numId = typeof b.skill_id === 'string' ? parseInt(b.skill_id, 10) : b.skill_id;
        const skill = skills.find(s => s.id === numId);
        return skill ? { skill_id: numId, created_at: b.created_at, skill } : null;
      })
      .filter((s): s is { skill_id: number; created_at: string; skill: Skill } => s !== null);

    return { data: bookmarkedSkills };
  },

  // Static mode doesn't support these operations
  addSkill: undefined,
  updateSkill: undefined,
  deleteSkill: undefined,
  getExternalRepos: undefined,
  addExternalRepo: undefined,
  removeExternalRepo: undefined,
  syncExternalRepo: undefined,
};
