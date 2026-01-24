/**
 * Data Provider Interface
 *
 * Abstraction layer to support both static (JSON files) and dynamic (SQLite) modes.
 */

import type {
  Skill,
  SkillListResponse,
  SkillDetailResponse,
  BookmarkListResponse,
} from '@ko-skills/shared';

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

export interface SearchResult extends SkillListResponse {
  query: string;
}

export interface ExternalRepo {
  id: number;
  repo_url: string;
  repo_name: string;
  submitted_by: string | null;
  status: 'pending' | 'active' | 'error';
  last_synced_at: string | null;
  error_message: string | null;
  created_at: string;
  updated_at: string;
}

export interface DataProvider {
  // Skills
  getSkills(params?: SkillsParams): Promise<SkillListResponse>;
  getSkillById(id: string | number): Promise<SkillDetailResponse>;
  searchSkills(query: string, page?: number, limit?: number): Promise<SearchResult>;
  getRelatedSkills(skillId: string | number, tags: string[], limit?: number): Promise<Skill[]>;
  getAdjacentSkills(skillId: string | number, sort?: 'stars' | 'recent'): Promise<{ prev: Skill | null; next: Skill | null }>;

  // Metadata
  getRepos(): Promise<{ data: RepoInfo[] }>;
  getTags(): Promise<{ data: TagInfo[] }>;

  // Bookmarks (client-side in static mode, server-side in dynamic mode)
  getBookmarks(): Promise<BookmarkListResponse>;

  // Dynamic mode only - these return null/no-op in static mode
  addSkill?(skill: Partial<Skill>): Promise<Skill | null>;
  updateSkill?(id: string | number, skill: Partial<Skill>): Promise<Skill | null>;
  deleteSkill?(id: string | number): Promise<boolean>;

  // External repos (dynamic mode only)
  getExternalRepos?(): Promise<ExternalRepo[]>;
  addExternalRepo?(repoUrl: string, submittedBy?: string): Promise<ExternalRepo | null>;
  removeExternalRepo?(id: number): Promise<boolean>;
  syncExternalRepo?(id: number): Promise<{ success: boolean; skillsAdded: number }>;
}

export interface TranslationService {
  translate(content: string, title: string, description: string): Promise<{
    title_ko: string;
    description_ko: string;
    content_ko: string;
  }>;
  translateSkill(skillId: string): Promise<Skill | null>;
  getTranslationStatus(): Promise<{
    total: number;
    translated: number;
    pending: number;
  }>;
}
