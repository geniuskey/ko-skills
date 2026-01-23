/**
 * Database Seed Script
 *
 * Populates the SQLite database from existing static JSON files.
 * Run with: npm run db:seed
 */

import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

interface SkillData {
  id: string;
  title: string;
  title_ko: string | null;
  description: string | null;
  description_ko: string | null;
  content: string | null;
  content_ko: string | null;
  source_url: string;
  repo_url: string | null;
  author: string | null;
  license: string | null;
  stars: number;
  last_updated_at: string | null;
  language_declared: string | null;
  is_korean: boolean;
  content_hash: string | null;
  created_at: string;
  updated_at: string;
  tags: string[];
}

async function main() {
  console.log('🌱 Starting database seed...');

  // Read skills from static JSON
  const skillsJsonPath = path.join(__dirname, '../public/data/skills.json');

  if (!fs.existsSync(skillsJsonPath)) {
    console.error('❌ skills.json not found. Run the static data generation script first.');
    process.exit(1);
  }

  const skillsData = JSON.parse(fs.readFileSync(skillsJsonPath, 'utf-8'));
  const skills: SkillData[] = skillsData.data;

  console.log(`📚 Found ${skills.length} skills to import`);

  // Clear existing data
  console.log('🗑️  Clearing existing data...');
  await prisma.translationJob.deleteMany();
  await prisma.note.deleteMany();
  await prisma.bookmark.deleteMany();
  await prisma.skillTag.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.externalRepo.deleteMany();

  // Import skills
  console.log('📥 Importing skills...');
  let imported = 0;
  let failed = 0;

  for (const skill of skills) {
    try {
      // Read individual skill file for full content
      const skillDetailPath = path.join(__dirname, `../public/data/skills/${skill.id}.json`);
      let content = skill.content;
      let content_ko = skill.content_ko;

      if (fs.existsSync(skillDetailPath)) {
        const detailData = JSON.parse(fs.readFileSync(skillDetailPath, 'utf-8'));
        content = detailData.data.content || content;
        content_ko = detailData.data.content_ko || content_ko;
      }

      // Create skill
      await prisma.skill.create({
        data: {
          id: skill.id,
          title: skill.title,
          title_ko: skill.title_ko,
          description: skill.description,
          description_ko: skill.description_ko,
          content: content,
          content_ko: content_ko,
          source_url: skill.source_url,
          repo_url: skill.repo_url,
          author: skill.author,
          license: skill.license,
          stars: skill.stars,
          last_updated_at: skill.last_updated_at ? new Date(skill.last_updated_at) : null,
          language_declared: skill.language_declared,
          is_korean: skill.is_korean,
          content_hash: skill.content_hash,
          created_at: new Date(skill.created_at),
          updated_at: new Date(skill.updated_at),
        },
      });

      // Create tags
      if (skill.tags && skill.tags.length > 0) {
        await prisma.skillTag.createMany({
          data: skill.tags.map(tag => ({
            skill_id: skill.id,
            tag: tag,
          })),
        });
      }

      imported++;
    } catch (error) {
      console.error(`❌ Failed to import skill ${skill.id}:`, error);
      failed++;
    }
  }

  console.log(`✅ Seed completed: ${imported} imported, ${failed} failed`);
}

main()
  .catch(e => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
