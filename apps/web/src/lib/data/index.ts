/**
 * Data Provider Entry Point
 *
 * Uses static provider with pre-generated JSON files for Cloudflare Pages hosting.
 */

import { staticProvider } from './static-provider';
import type { DataProvider, SkillsParams, RepoInfo, TagInfo, SearchResult, ExternalRepo } from './types';
import type { SkillListResponse, SkillDetailResponse, BookmarkListResponse, Skill } from '@ko-skills/shared';

export type { DataProvider, SkillsParams, RepoInfo, TagInfo, SearchResult, ExternalRepo };

export async function getSkills(params?: SkillsParams): Promise<SkillListResponse> {
  return staticProvider.getSkills(params);
}

export async function getSkillById(id: string | number): Promise<SkillDetailResponse> {
  return staticProvider.getSkillById(id);
}

export async function searchSkills(query: string, page?: number, limit?: number): Promise<SearchResult> {
  return staticProvider.searchSkills(query, page, limit);
}

export async function getRelatedSkills(skillId: string | number, tags: string[], limit?: number): Promise<Skill[]> {
  return staticProvider.getRelatedSkills(skillId, tags, limit);
}

export async function getAdjacentSkills(skillId: string | number, sort?: 'stars' | 'recent'): Promise<{ prev: Skill | null; next: Skill | null }> {
  return staticProvider.getAdjacentSkills(skillId, sort);
}

export async function getRepos(): Promise<{ data: RepoInfo[] }> {
  return staticProvider.getRepos();
}

export async function getTags(): Promise<{ data: TagInfo[] }> {
  return staticProvider.getTags();
}

export async function getBookmarks(): Promise<BookmarkListResponse> {
  return staticProvider.getBookmarks();
}
