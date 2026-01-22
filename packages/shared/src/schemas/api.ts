import { z } from 'zod';
import { SkillSchema, BookmarkSchema, NoteSchema } from './skill';

// API Query Parameters
export const SkillsListQuerySchema = z.object({
  lang: z.enum(['ko', 'all']).default('ko'),
  sort: z.enum(['stars', 'recent']).default('stars'), // stars = user likes
  tag: z.string().optional(),
  repo: z.string().optional(), // Filter by repo_url (e.g., "github.com/owner/repo")
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});

export const SearchQuerySchema = z.object({
  q: z.string().min(1),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});

// API Responses
export const SkillListResponseSchema = z.object({
  data: z.array(SkillSchema),
  pagination: z.object({
    page: z.number(),
    limit: z.number(),
    total: z.number(),
    totalPages: z.number(),
  }),
});

export const SkillDetailResponseSchema = z.object({
  data: SkillSchema.extend({
    tags: z.array(z.string()),
    isBookmarked: z.boolean(),
    notes: z.array(NoteSchema),
  }),
});

export const BookmarkListResponseSchema = z.object({
  data: z.array(
    BookmarkSchema.extend({
      skill: SkillSchema,
    })
  ),
});

export const ApiErrorSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
  }),
});

// SkillsMP External API Response (예상 구조)
export const SkillsMPSkillSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable().optional(),
  url: z.string().url(),
  repository: z.string().url().nullable().optional(),
  author: z.string().nullable().optional(),
  license: z.string().nullable().optional(),
  stars: z.number().int().optional().default(0),
  updatedAt: z.string().datetime().nullable().optional(),
  language: z.string().nullable().optional(),
  content: z.string().nullable().optional(),
  tags: z.array(z.string()).optional().default([]),
});

export const SkillsMPApiResponseSchema = z.object({
  skills: z.array(SkillsMPSkillSchema),
  nextCursor: z.string().nullable().optional(),
  total: z.number().int().optional(),
});

export type SkillsListQuery = z.infer<typeof SkillsListQuerySchema>;
export type SearchQuery = z.infer<typeof SearchQuerySchema>;
export type SkillListResponse = z.infer<typeof SkillListResponseSchema>;
export type SkillDetailResponse = z.infer<typeof SkillDetailResponseSchema>;
export type BookmarkListResponse = z.infer<typeof BookmarkListResponseSchema>;
export type ApiError = z.infer<typeof ApiErrorSchema>;
export type SkillsMPSkill = z.infer<typeof SkillsMPSkillSchema>;
export type SkillsMPApiResponse = z.infer<typeof SkillsMPApiResponseSchema>;
