import { z } from 'zod';

export const SkillSchema = z.object({
  id: z.number().int(),
  slug: z.string(),
  title: z.string(),
  title_ko: z.string().nullable(),
  description: z.string().nullable(),
  description_ko: z.string().nullable(),
  content: z.string().nullable(),
  content_ko: z.string().nullable(),
  source_url: z.string().url(),
  repo_url: z.string().url().nullable(),
  author: z.string().nullable(),
  license: z.string().nullable(),
  stars: z.number().int().default(0), // User likes on ko-skills
  last_updated_at: z.string().datetime().nullable(),
  language_declared: z.string().nullable(),
  is_korean: z.boolean().default(false),
  content_hash: z.string().nullable(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
  tags: z.array(z.string()).default([]),
});

export const SkillInsertSchema = SkillSchema.omit({
  created_at: true,
  updated_at: true,
}).partial({
  is_korean: true,
  content_hash: true,
});

export const SkillTagSchema = z.object({
  skill_id: z.number().int(),
  tag: z.string(),
});

export const BookmarkSchema = z.object({
  skill_id: z.number().int(),
  created_at: z.string().datetime(),
});

export const NoteSchema = z.object({
  id: z.number().int(),
  skill_id: z.number().int(),
  note: z.string(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
});

export const NoteInsertSchema = NoteSchema.pick({
  skill_id: true,
  note: true,
});

export type Skill = z.infer<typeof SkillSchema>;
export type SkillInsert = z.infer<typeof SkillInsertSchema>;
export type SkillTag = z.infer<typeof SkillTagSchema>;
export type Bookmark = z.infer<typeof BookmarkSchema>;
export type Note = z.infer<typeof NoteSchema>;
export type NoteInsert = z.infer<typeof NoteInsertSchema>;
