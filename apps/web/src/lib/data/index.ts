/**
 * Data Provider Entry Point
 *
 * Switches between static and dynamic providers based on MODE environment variable.
 *
 * MODE=static  - Uses pre-generated JSON files (default, for cloud hosting)
 * MODE=dynamic - Uses SQLite database (for self-hosted intranet)
 */

import { staticProvider } from './static-provider';
import type { DataProvider, SkillsParams, RepoInfo, TagInfo, SearchResult, ExternalRepo } from './types';

export type { DataProvider, SkillsParams, RepoInfo, TagInfo, SearchResult, ExternalRepo };

const MODE = process.env.NEXT_PUBLIC_MODE || process.env.MODE || 'static';

export const isDynamicMode = MODE === 'dynamic';
export const isStaticMode = MODE === 'static';

/**
 * Get the data provider lazily to avoid loading Prisma in static mode
 */
async function getDynamicProvider(): Promise<DataProvider> {
  const { dynamicProvider } = await import('./dynamic-provider');
  return dynamicProvider;
}

/**
 * The data provider instance based on current mode
 * For static mode, use staticProvider directly
 * For dynamic mode, functions will lazily load dynamicProvider
 */
const getProvider = async (): Promise<DataProvider> => {
  if (isDynamicMode) {
    return getDynamicProvider();
  }
  return staticProvider;
};

// For static mode, we can export functions directly
// For dynamic mode, we need async wrappers

import type { SkillListResponse, SkillDetailResponse, BookmarkListResponse, Skill } from '@ko-skills/shared';

export async function getSkills(params?: SkillsParams): Promise<SkillListResponse> {
  const provider = await getProvider();
  return provider.getSkills(params);
}

export async function getSkillById(id: string): Promise<SkillDetailResponse> {
  const provider = await getProvider();
  return provider.getSkillById(id);
}

export async function searchSkills(query: string, page?: number, limit?: number): Promise<SearchResult> {
  const provider = await getProvider();
  return provider.searchSkills(query, page, limit);
}

export async function getRelatedSkills(skillId: string, tags: string[], limit?: number): Promise<Skill[]> {
  const provider = await getProvider();
  return provider.getRelatedSkills(skillId, tags, limit);
}

export async function getAdjacentSkills(skillId: string, sort?: 'stars' | 'recent'): Promise<{ prev: Skill | null; next: Skill | null }> {
  const provider = await getProvider();
  return provider.getAdjacentSkills(skillId, sort);
}

export async function getRepos(): Promise<{ data: RepoInfo[] }> {
  const provider = await getProvider();
  return provider.getRepos();
}

export async function getTags(): Promise<{ data: TagInfo[] }> {
  const provider = await getProvider();
  return provider.getTags();
}

export async function getBookmarks(): Promise<BookmarkListResponse> {
  const provider = await getProvider();
  return provider.getBookmarks();
}

// Dynamic mode only functions
export async function addSkill(skill: Partial<Skill>): Promise<Skill | null> {
  if (!isDynamicMode) return null;
  const provider = await getProvider();
  return provider.addSkill?.(skill) ?? null;
}

export async function updateSkill(id: string, skill: Partial<Skill>): Promise<Skill | null> {
  if (!isDynamicMode) return null;
  const provider = await getProvider();
  return provider.updateSkill?.(id, skill) ?? null;
}

export async function deleteSkill(id: string): Promise<boolean> {
  if (!isDynamicMode) return false;
  const provider = await getProvider();
  return provider.deleteSkill?.(id) ?? false;
}

export async function getExternalRepos(): Promise<ExternalRepo[]> {
  if (!isDynamicMode) return [];
  const provider = await getProvider();
  return provider.getExternalRepos?.() ?? [];
}

export async function addExternalRepo(repoUrl: string, submittedBy?: string): Promise<ExternalRepo | null> {
  if (!isDynamicMode) return null;
  const provider = await getProvider();
  return provider.addExternalRepo?.(repoUrl, submittedBy) ?? null;
}

export async function removeExternalRepo(id: number): Promise<boolean> {
  if (!isDynamicMode) return false;
  const provider = await getProvider();
  return provider.removeExternalRepo?.(id) ?? false;
}

export async function syncExternalRepo(id: number): Promise<{ success: boolean; skillsAdded: number }> {
  if (!isDynamicMode) return { success: false, skillsAdded: 0 };
  const provider = await getProvider();
  return provider.syncExternalRepo?.(id) ?? { success: false, skillsAdded: 0 };
}
