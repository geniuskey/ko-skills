#!/usr/bin/env node

/**
 * Update Korean translations in the database from local markdown files
 *
 * Usage: node scripts/update-korean-translations.js
 *
 * Environment variables:
 *   API_URL - Worker API URL (default: https://ko-skills-worker.geniuskey.workers.dev)
 *   ADMIN_PASSWORD - Admin password for authentication
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const API_URL = process.env.API_URL || 'https://ko-skills-worker.geniuskey.workers.dev';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

const SKILLS_KO_DIR = path.join(__dirname, '..', 'data', 'skills-ko');

function parseMarkdown(content) {
  // Parse YAML frontmatter
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);
  if (!frontmatterMatch) {
    return { name: null, description: null, body: content };
  }

  const frontmatter = frontmatterMatch[1];
  const body = content.slice(frontmatterMatch[0].length).trim();

  // Parse name
  const nameMatch = frontmatter.match(/name:\s*["']?([^"'\n]+)["']?/);
  const name = nameMatch ? nameMatch[1].trim() : null;

  // Parse description (may be multiline with quotes)
  let description = null;
  const descMatch = frontmatter.match(/description:\s*"([^"]+)"/);
  if (descMatch) {
    description = descMatch[1].trim();
  } else {
    // Try simple match without quotes
    const simpleDescMatch = frontmatter.match(/description:\s*([^\n]+)/);
    if (simpleDescMatch) {
      description = simpleDescMatch[1].trim();
    }
  }

  return { name, description, body };
}

async function updateSkill(skillId, titleKo, descriptionKo, contentKo) {
  // First get the existing skill data
  const getResponse = await fetch(`${API_URL}/api/skills/${skillId}`);
  if (!getResponse.ok) {
    throw new Error(`Failed to get skill ${skillId}: ${getResponse.status}`);
  }

  const { data: existing } = await getResponse.json();

  // Update with Korean content
  const updateData = {
    id: skillId,
    title: existing.title,
    title_ko: titleKo,
    description: existing.description,
    description_ko: descriptionKo,
    content: existing.content,
    content_ko: contentKo,
    source_url: existing.source_url,
    repo_url: existing.repo_url,
    author: existing.author,
    license: existing.license,
  };

  const headers = {
    'Content-Type': 'application/json',
  };

  if (ADMIN_PASSWORD) {
    headers['X-Admin-Password'] = ADMIN_PASSWORD;
  }

  const response = await fetch(`${API_URL}/api/admin/skills`, {
    method: 'POST',
    headers,
    body: JSON.stringify(updateData),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to update skill ${skillId}: ${response.status} - ${error}`);
  }

  return response.json();
}

async function main() {
  console.log('📚 Updating Korean translations...\n');
  console.log(`API URL: ${API_URL}`);
  console.log(`Skills KO Dir: ${SKILLS_KO_DIR}\n`);

  // Read all markdown files
  const files = fs.readdirSync(SKILLS_KO_DIR).filter(f => f.endsWith('.md'));
  console.log(`Found ${files.length} Korean translation files\n`);

  let success = 0;
  let failed = 0;

  for (const file of files) {
    const skillId = path.basename(file, '.md');
    const filePath = path.join(SKILLS_KO_DIR, file);

    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      const { name, description } = parseMarkdown(content);

      // Use parsed name as title, fallback to skill ID
      const titleKo = name || skillId;
      const descriptionKo = description;
      const contentKo = content; // Full content including frontmatter

      console.log(`Updating ${skillId}...`);
      console.log(`  Title KO: ${titleKo.substring(0, 50)}${titleKo.length > 50 ? '...' : ''}`);
      console.log(`  Desc KO: ${descriptionKo ? descriptionKo.substring(0, 50) + '...' : '(none)'}`);

      await updateSkill(skillId, titleKo, descriptionKo, contentKo);
      console.log(`  ✅ Updated\n`);
      success++;
    } catch (error) {
      console.error(`  ❌ Error: ${error.message}\n`);
      failed++;
    }
  }

  console.log('─'.repeat(50));
  console.log(`\n✅ Success: ${success}`);
  console.log(`❌ Failed: ${failed}`);
}

main().catch(console.error);
