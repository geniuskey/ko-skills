import type {
  Skill,
  SkillListResponse,
  SkillDetailResponse,
  BookmarkListResponse,
} from '@ko-skills/shared';

// Cache for skills data
let skillsCache: Skill[] | null = null;
const skillDetailsCache: Map<string, SkillDetailResponse['data']> = new Map();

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

export interface SkillsParams {
  lang?: 'ko' | 'all';
  sort?: 'stars' | 'recent';
  tags?: string[];
  repo?: string;
  page?: number;
  limit?: number;
}

export interface RepoInfo {
  repo_url: string;
  repo_name: string;
  skill_count: number;
  total_stars: number;
}

export interface TagInfo {
  name: string;
  count: number;
}

// Cache for tags data
let tagsCache: TagInfo[] | null = null;

export async function getTags(): Promise<{ data: TagInfo[] }> {
  if (tagsCache) {
    return { data: tagsCache };
  }
  const result = await fetchJSON<{ data: TagInfo[] }>('/data/tags.json');
  tagsCache = result.data;
  return result;
}

export async function getSkills(params: SkillsParams = {}): Promise<SkillListResponse> {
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
}

export async function getRepos(): Promise<{ data: RepoInfo[] }> {
  return fetchJSON<{ data: RepoInfo[] }>('/data/repos.json');
}

export async function getSkillById(id: string): Promise<SkillDetailResponse> {
  // Check cache first
  if (skillDetailsCache.has(id)) {
    return { data: skillDetailsCache.get(id)! };
  }

  try {
    const result = await fetchJSON<SkillDetailResponse>(`/data/skills/${id}.json`);
    skillDetailsCache.set(id, result.data);
    return result;
  } catch {
    throw new Error(`Skill not found: ${id}`);
  }
}

export async function searchSkills(
  q: string,
  page = 1,
  limit = 20
): Promise<SkillListResponse & { query: string }> {
  const skills = await loadSkills();
  const query = q.toLowerCase();

  // Search in title, title_ko, description, description_ko
  const filtered = skills.filter(skill => {
    const title = (skill.title || '').toLowerCase();
    const titleKo = (skill.title_ko || '').toLowerCase();
    const desc = (skill.description || '').toLowerCase();
    const descKo = (skill.description_ko || '').toLowerCase();
    const author = (skill.author || '').toLowerCase();

    return (
      title.includes(query) ||
      titleKo.includes(query) ||
      desc.includes(query) ||
      descKo.includes(query) ||
      author.includes(query) ||
      skill.id.toLowerCase().includes(query)
    );
  });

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
}

// Bookmarks are now fully managed in localStorage (see lib/bookmarks.ts)
// These functions are kept for API compatibility but delegate to localStorage

import { getBookmarks as getLocalBookmarks } from './bookmarks';

export async function getBookmarks(): Promise<BookmarkListResponse> {
  const bookmarks = getLocalBookmarks();
  const skills = await loadSkills();

  // Get skill data for bookmarked items
  const bookmarkedSkills = bookmarks
    .map(b => {
      const skill = skills.find(s => s.id === b.skill_id);
      return skill ? { skill_id: b.skill_id, created_at: b.created_at, skill } : null;
    })
    .filter((s): s is { skill_id: string; created_at: string; skill: Skill } => s !== null);

  return {
    data: bookmarkedSkills,
  };
}

// No-op functions for API compatibility (bookmarks managed locally)
export async function addBookmark(_skillId: string): Promise<{ success: boolean }> {
  // Bookmarks are managed via lib/bookmarks.ts
  return { success: true };
}

export async function removeBookmark(_skillId: string): Promise<{ success: boolean }> {
  // Bookmarks are managed via lib/bookmarks.ts
  return { success: true };
}

// Notes are now managed in localStorage
const NOTES_STORAGE_KEY = 'ko-skills-notes';

interface LocalNote {
  id: number;
  skill_id: string;
  note: string;
  created_at: string;
  updated_at: string;
}

function getLocalNotes(): LocalNote[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(NOTES_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveLocalNotes(notes: LocalNote[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
}

export async function getNotes(skillId: string) {
  const notes = getLocalNotes().filter(n => n.skill_id === skillId);
  return { data: notes };
}

export async function createNote(skillId: string, note: string) {
  const notes = getLocalNotes();
  const now = new Date().toISOString();
  const newNote: LocalNote = {
    id: Date.now(),
    skill_id: skillId,
    note,
    created_at: now,
    updated_at: now,
  };
  notes.unshift(newNote);
  saveLocalNotes(notes);
  return { success: true, data: newNote };
}

export async function updateNote(noteId: number, note: string) {
  const notes = getLocalNotes();
  const index = notes.findIndex(n => n.id === noteId);
  if (index === -1) {
    throw new Error('Note not found');
  }
  notes[index] = {
    ...notes[index],
    note,
    updated_at: new Date().toISOString(),
  };
  saveLocalNotes(notes);
  return { success: true, data: notes[index] };
}

export async function deleteNote(noteId: number) {
  const notes = getLocalNotes().filter(n => n.id !== noteId);
  saveLocalNotes(notes);
  return { success: true };
}

// Like functionality using localStorage
const LIKES_STORAGE_KEY = 'ko-skills-likes';

function getLikedSkillIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(LIKES_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveLikedSkillIds(ids: string[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(ids));
}

export function isLiked(skillId: string): boolean {
  return getLikedSkillIds().includes(skillId);
}

export async function likeSkill(skillId: string): Promise<{ success: boolean; stars: number }> {
  const liked = getLikedSkillIds();
  if (!liked.includes(skillId)) {
    liked.push(skillId);
    saveLikedSkillIds(liked);
  }
  // In static mode, we can't actually update the star count on the server
  // Just return a fake increment
  return { success: true, stars: liked.length };
}

export async function unlikeSkill(skillId: string): Promise<{ success: boolean; stars: number }> {
  const liked = getLikedSkillIds().filter(id => id !== skillId);
  saveLikedSkillIds(liked);
  return { success: true, stars: Math.max(0, liked.length) };
}

// Get related skills based on matching tags
export async function getRelatedSkills(
  skillId: string,
  tags: string[],
  limit = 4
): Promise<Skill[]> {
  const skills = await loadSkills();

  // Score each skill by number of matching tags
  const scored = skills
    .filter(s => s.id !== skillId) // Exclude current skill
    .map(s => {
      const skillTags = (s as Skill & { tags?: string[] }).tags || [];
      const matchCount = tags.filter(tag => skillTags.includes(tag)).length;
      return { skill: s, score: matchCount };
    })
    .filter(item => item.score > 0) // Only include skills with at least one matching tag
    .sort((a, b) => {
      // Sort by match count, then by stars
      if (b.score !== a.score) return b.score - a.score;
      return b.skill.stars - a.skill.stars;
    });

  return scored.slice(0, limit).map(item => item.skill);
}

// Get adjacent skills for prev/next navigation
export async function getAdjacentSkills(
  skillId: string,
  sort: 'stars' | 'recent' = 'stars'
): Promise<{ prev: Skill | null; next: Skill | null }> {
  let skills = await loadSkills();

  // Sort skills
  if (sort === 'stars') {
    skills = [...skills].sort((a, b) => b.stars - a.stars);
  } else {
    skills = [...skills].sort((a, b) =>
      new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    );
  }

  const currentIndex = skills.findIndex(s => s.id === skillId);
  if (currentIndex === -1) {
    return { prev: null, next: null };
  }

  return {
    prev: currentIndex > 0 ? skills[currentIndex - 1] : null,
    next: currentIndex < skills.length - 1 ? skills[currentIndex + 1] : null,
  };
}
