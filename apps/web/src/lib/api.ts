import type {
  SkillListResponse,
  SkillDetailResponse,
  BookmarkListResponse,
} from '@ko-skills/shared';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8787';

async function fetchAPI<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(error.error?.message || error.message || 'Request failed');
  }

  return response.json();
}

export interface SkillsParams {
  lang?: 'ko' | 'all';
  sort?: 'stars' | 'recent';
  tag?: string;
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

export async function getSkills(params: SkillsParams = {}): Promise<SkillListResponse> {
  const searchParams = new URLSearchParams();
  if (params.lang) searchParams.set('lang', params.lang);
  if (params.sort) searchParams.set('sort', params.sort);
  if (params.tag) searchParams.set('tag', params.tag);
  if (params.repo) searchParams.set('repo', params.repo);
  if (params.page) searchParams.set('page', String(params.page));
  if (params.limit) searchParams.set('limit', String(params.limit));

  const query = searchParams.toString();
  return fetchAPI<SkillListResponse>(`/api/skills${query ? `?${query}` : ''}`);
}

export async function getRepos(): Promise<{ data: RepoInfo[] }> {
  return fetchAPI<{ data: RepoInfo[] }>('/api/skills/repos');
}

export async function getSkillById(id: string): Promise<SkillDetailResponse> {
  return fetchAPI<SkillDetailResponse>(`/api/skills/${id}`);
}

export async function searchSkills(
  q: string,
  page = 1,
  limit = 20
): Promise<SkillListResponse & { query: string }> {
  const searchParams = new URLSearchParams({ q, page: String(page), limit: String(limit) });
  return fetchAPI(`/api/search?${searchParams.toString()}`);
}

export async function getBookmarks(): Promise<BookmarkListResponse> {
  return fetchAPI<BookmarkListResponse>('/api/bookmarks');
}

export async function addBookmark(skillId: string): Promise<{ success: boolean }> {
  return fetchAPI(`/api/bookmarks/${skillId}`, { method: 'POST' });
}

export async function removeBookmark(skillId: string): Promise<{ success: boolean }> {
  return fetchAPI(`/api/bookmarks/${skillId}`, { method: 'DELETE' });
}

export async function getNotes(skillId: string) {
  return fetchAPI<{ data: Array<{ id: number; note: string; created_at: string }> }>(
    `/api/notes/${skillId}`
  );
}

export async function createNote(skillId: string, note: string) {
  return fetchAPI(`/api/notes/${skillId}`, {
    method: 'POST',
    body: JSON.stringify({ note }),
  });
}

export async function updateNote(noteId: number, note: string) {
  return fetchAPI(`/api/notes/${noteId}`, {
    method: 'PUT',
    body: JSON.stringify({ note }),
  });
}

export async function deleteNote(noteId: number) {
  return fetchAPI(`/api/notes/${noteId}`, { method: 'DELETE' });
}

export async function likeSkill(skillId: string): Promise<{ success: boolean; stars: number }> {
  return fetchAPI(`/api/skills/${skillId}/like`, { method: 'POST' });
}

export async function unlikeSkill(skillId: string): Promise<{ success: boolean; stars: number }> {
  return fetchAPI(`/api/skills/${skillId}/like`, { method: 'DELETE' });
}
