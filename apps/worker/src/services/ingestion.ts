import {
  detectKorean,
  calculateQualityScore,
  type SkillsMPSkill,
} from '@ko-skills/shared';
import type { Env } from '../types';
import { fetchAllSkills } from './skillsmp';
import { invalidateCache } from './cache';

function generateContentHash(skill: SkillsMPSkill): string {
  const content = [skill.name, skill.description, skill.content, skill.updatedAt].join('|');
  let hash = 0;
  for (let i = 0; i < content.length; i++) {
    const char = content.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return hash.toString(16);
}

export async function ingestSkills(env: Env): Promise<{ inserted: number; updated: number }> {
  console.log('Starting skill ingestion...');

  const skills = await fetchAllSkills(env);
  console.log(`Fetched ${skills.length} skills from SkillsMP`);

  let inserted = 0;
  let updated = 0;

  for (const skill of skills) {
    const contentHash = generateContentHash(skill);

    // Check if skill exists and if content has changed
    const existing = await env.DB.prepare('SELECT content_hash FROM skills WHERE id = ?')
      .bind(skill.id)
      .first<{ content_hash: string | null }>();

    if (existing && existing.content_hash === contentHash) {
      // No changes, skip
      continue;
    }

    // Determine if Korean
    const isKorean = detectKorean({
      languageDeclared: skill.language,
      title: skill.name,
      description: skill.description,
      content: skill.content,
    });

    // Calculate quality score
    const qualityScore = calculateQualityScore({
      stars: skill.stars,
      last_updated_at: skill.updatedAt,
      description: skill.description,
      content: skill.content,
    });

    // Upsert skill
    await env.DB.prepare(
      `INSERT INTO skills (id, title, description, source_url, repo_url, author, license, stars, last_updated_at, language_declared, is_korean, quality_score, content_hash, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(id) DO UPDATE SET
         title = excluded.title,
         description = excluded.description,
         source_url = excluded.source_url,
         repo_url = excluded.repo_url,
         author = excluded.author,
         license = excluded.license,
         stars = excluded.stars,
         last_updated_at = excluded.last_updated_at,
         language_declared = excluded.language_declared,
         is_korean = excluded.is_korean,
         quality_score = excluded.quality_score,
         content_hash = excluded.content_hash,
         updated_at = datetime('now')`
    )
      .bind(
        skill.id,
        skill.name,
        skill.description ?? null,
        skill.url,
        skill.repository ?? null,
        skill.author ?? null,
        skill.license ?? null,
        skill.stars ?? 0,
        skill.updatedAt ?? null,
        skill.language ?? null,
        isKorean ? 1 : 0,
        qualityScore,
        contentHash
      )
      .run();

    if (existing) {
      updated++;
    } else {
      inserted++;
    }

    // Upsert tags
    if (skill.tags && skill.tags.length > 0) {
      // Delete existing tags
      await env.DB.prepare('DELETE FROM skill_tags WHERE skill_id = ?').bind(skill.id).run();

      // Insert new tags
      for (const tag of skill.tags) {
        await env.DB.prepare('INSERT INTO skill_tags (skill_id, tag) VALUES (?, ?)')
          .bind(skill.id, tag)
          .run();
      }
    }
  }

  // Invalidate caches
  await invalidateCache(env, 'skills:list:*');

  console.log(`Ingestion complete: ${inserted} inserted, ${updated} updated`);
  return { inserted, updated };
}
