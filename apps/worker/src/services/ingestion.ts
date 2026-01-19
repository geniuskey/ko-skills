import { detectKorean } from '@ko-skills/shared';
import type { Env } from '../types';
import { fetchAllSkillsFromGitHub, fetchSkillById, type GitHubSkill } from './github';
import { invalidateCache } from './cache';

function generateContentHash(skill: GitHubSkill): string {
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
  console.log('Starting skill ingestion from GitHub...');

  const skills = await fetchAllSkillsFromGitHub(env);
  console.log(`Fetched ${skills.length} skills from GitHub`);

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

    // Determine if Korean (GitHub skills are English by default)
    const isKorean = detectKorean({
      languageDeclared: null,
      title: skill.name,
      description: skill.description,
      content: skill.content,
    });

    // Upsert skill (stars is NOT updated - it's user likes now)
    await env.DB.prepare(
      `INSERT INTO skills (id, title, description, content, source_url, repo_url, author, license, stars, last_updated_at, language_declared, is_korean, content_hash, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(id) DO UPDATE SET
         title = excluded.title,
         description = excluded.description,
         content = excluded.content,
         source_url = excluded.source_url,
         repo_url = excluded.repo_url,
         author = excluded.author,
         license = excluded.license,
         last_updated_at = excluded.last_updated_at,
         language_declared = excluded.language_declared,
         is_korean = excluded.is_korean,
         content_hash = excluded.content_hash,
         updated_at = datetime('now')`
    )
      .bind(
        skill.id,
        skill.name,
        skill.description ?? null,
        skill.content ?? null,
        skill.url,
        skill.repository ?? null,
        skill.author ?? null,
        skill.license ?? null,
        skill.updatedAt ?? null,
        null, // language_declared
        isKorean ? 1 : 0,
        contentHash
      )
      .run();

    if (existing) {
      updated++;
    } else {
      inserted++;
    }
  }

  // Invalidate caches
  await invalidateCache(env, 'skills:list:*');

  console.log(`Ingestion complete: ${inserted} inserted, ${updated} updated`);
  return { inserted, updated };
}

/**
 * Sync metadata from GitHub (last_updated_at).
 * Stars are NOT synced - they represent user likes on ko-skills.
 */
export async function syncSkillMetadata(env: Env): Promise<{ synced: number; failed: number }> {
  console.log('Starting skill metadata sync from GitHub...');

  // Get all skill IDs from our DB
  const { results } = await env.DB.prepare('SELECT id FROM skills').all<{ id: string }>();

  if (!results || results.length === 0) {
    console.log('No skills to sync');
    return { synced: 0, failed: 0 };
  }

  let synced = 0;
  let failed = 0;

  for (const dbSkill of results) {
    try {
      const apiSkill = await fetchSkillById(env, dbSkill.id);

      if (!apiSkill) {
        console.log(`Skill ${dbSkill.id} not found in GitHub`);
        failed++;
        continue;
      }

      // Update only last_updated_at (NOT stars - those are user likes)
      await env.DB.prepare(
        `UPDATE skills SET
          last_updated_at = ?,
          updated_at = datetime('now')
        WHERE id = ?`
      )
        .bind(apiSkill.updatedAt ?? null, dbSkill.id)
        .run();

      synced++;
      console.log(`Synced ${dbSkill.id}: last_updated=${apiSkill.updatedAt}`);
    } catch (error) {
      console.error(`Failed to sync skill ${dbSkill.id}:`, error);
      failed++;
    }
  }

  // Invalidate caches
  await invalidateCache(env, 'skills:list:*');

  console.log(`Metadata sync complete: ${synced} synced, ${failed} failed`);
  return { synced, failed };
}
