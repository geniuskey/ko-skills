#!/usr/bin/env node

/**
 * Add skills from local markdown files to the database
 * Creates new skills or updates existing ones
 *
 * Usage: node scripts/add-local-skills.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const API_URL = process.env.API_URL || 'https://ko-skills-worker.geniuskey.workers.dev';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

const SKILLS_EN_DIR = path.join(__dirname, '..', 'data', 'skills-en');
const SKILLS_KO_DIR = path.join(__dirname, '..', 'data', 'skills-ko');

function parseMarkdown(content) {
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);
  if (!frontmatterMatch) {
    return { name: null, description: null, body: content };
  }

  const frontmatter = frontmatterMatch[1];
  const body = content.slice(frontmatterMatch[0].length).trim();

  const nameMatch = frontmatter.match(/name:\s*["']?([^"'\n]+)["']?/);
  const name = nameMatch ? nameMatch[1].trim() : null;

  let description = null;
  const descMatch = frontmatter.match(/description:\s*"([^"]+)"/);
  if (descMatch) {
    description = descMatch[1].trim();
  } else {
    const simpleDescMatch = frontmatter.match(/description:\s*([^\n]+)/);
    if (simpleDescMatch) {
      description = simpleDescMatch[1].trim().replace(/^["']|["']$/g, '');
    }
  }

  return { name, description, body };
}

async function addOrUpdateSkill(skillData) {
  const headers = {
    'Content-Type': 'application/json',
  };

  if (ADMIN_PASSWORD) {
    headers['X-Admin-Password'] = ADMIN_PASSWORD;
  }

  const response = await fetch(`${API_URL}/api/admin/skills`, {
    method: 'POST',
    headers,
    body: JSON.stringify(skillData),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to add/update skill ${skillData.id}: ${response.status} - ${error}`);
  }

  return response.json();
}

async function main() {
  console.log('📚 Adding skills from local files...\n');
  console.log(`API URL: ${API_URL}`);
  console.log(`Skills EN Dir: ${SKILLS_EN_DIR}`);
  console.log(`Skills KO Dir: ${SKILLS_KO_DIR}\n`);

  // Get all skill files
  const enFiles = fs.readdirSync(SKILLS_EN_DIR).filter(f => f.endsWith('.md'));
  const koFiles = fs.readdirSync(SKILLS_KO_DIR).filter(f => f.endsWith('.md'));

  // Create a map of all skills
  const skillIds = new Set([
    ...enFiles.map(f => path.basename(f, '.md')),
    ...koFiles.map(f => path.basename(f, '.md'))
  ]);

  console.log(`Found ${skillIds.size} unique skills\n`);

  let created = 0;
  let updated = 0;
  let failed = 0;

  for (const skillId of skillIds) {
    try {
      const enPath = path.join(SKILLS_EN_DIR, `${skillId}.md`);
      const koPath = path.join(SKILLS_KO_DIR, `${skillId}.md`);

      let enContent = null;
      let koContent = null;
      let enParsed = { name: null, description: null };
      let koParsed = { name: null, description: null };

      if (fs.existsSync(enPath)) {
        enContent = fs.readFileSync(enPath, 'utf-8');
        enParsed = parseMarkdown(enContent);
      }

      if (fs.existsSync(koPath)) {
        koContent = fs.readFileSync(koPath, 'utf-8');
        koParsed = parseMarkdown(koContent);
      }

      // Determine source URL based on skill origin
      const repoMappings = {
        // GitHub Copilot skills
        'appinsights-instrumentation': { repo: 'github/awesome-copilot', author: 'GitHub' },
        'azure-resource-visualizer': { repo: 'github/awesome-copilot', author: 'GitHub' },
        'azure-role-selector': { repo: 'github/awesome-copilot', author: 'GitHub' },
        'azure-static-web-apps': { repo: 'github/awesome-copilot', author: 'GitHub' },
        'github-issues': { repo: 'github/awesome-copilot', author: 'GitHub' },
        'microsoft-code-reference': { repo: 'github/awesome-copilot', author: 'GitHub' },
        'microsoft-docs': { repo: 'github/awesome-copilot', author: 'GitHub' },
        'nuget-manager': { repo: 'github/awesome-copilot', author: 'GitHub' },
        'snowflake-semanticview': { repo: 'github/awesome-copilot', author: 'GitHub' },
        'vscode-ext-commands': { repo: 'github/awesome-copilot', author: 'GitHub' },
        'vscode-ext-localization': { repo: 'github/awesome-copilot', author: 'GitHub' },
        'web-design-reviewer': { repo: 'github/awesome-copilot', author: 'GitHub' },
        'copilot-webapp-testing': { repo: 'github/awesome-copilot', author: 'GitHub' },
        // n8n skills
        'create-pr': { repo: 'n8n-io/n8n', author: 'n8n' },
        // prompts.chat skills
        'prompt-lookup': { repo: 'f/awesome-chatgpt-prompts', author: 'prompts.chat' },
        'skill-lookup': { repo: 'f/awesome-chatgpt-prompts', author: 'prompts.chat' },
        // Next.js skills
        'nextjs-cache-components': { repo: 'vercel/next.js', author: 'Vercel' },
        'nextjs-update-docs': { repo: 'vercel/next.js', author: 'Vercel' },
        // Electron skills
        'electron-chromium-upgrade': { repo: 'electron/electron', author: 'Electron' },
        // Bun skills
        'bun-file-io': { repo: 'oven-sh/bun', author: 'Oven' },
        // Sentry skills
        'sentry-migration': { repo: 'getsentry/sentry', author: 'Sentry' },
        // Payload CMS skills
        'payload-translations': { repo: 'payloadcms/payload', author: 'Payload' },
        // Context7 skills
        'context7-docs-lookup': { repo: 'upstash/context7', author: 'Upstash' },
        // Ghost skills
        'ghost-database-migration': { repo: 'TryGhost/Ghost', author: 'Ghost' },
        // Gemini skills
        'gemini-skill-creator': { repo: 'anthropics/claude-code', author: 'Google' },
        // Dify skills
        'dify-component-refactoring': { repo: 'langgenius/dify', author: 'Dify' },
        'dify-frontend-code-review': { repo: 'langgenius/dify', author: 'Dify' },
        'dify-frontend-testing': { repo: 'langgenius/dify', author: 'Dify' },
        'dify-orpc-contract-first': { repo: 'langgenius/dify', author: 'Dify' },
        // Vercel skills
        'vercel-react-best-practices': { repo: 'vercel/next.js', author: 'Vercel' },
        'web-design-guidelines': { repo: 'vercel/next.js', author: 'Vercel' },
        // Metabase skills
        'metabase-malli-schemas': { repo: 'metabase/metabase', author: 'Metabase' },
        'metabase-analytics-events': { repo: 'metabase/metabase', author: 'Metabase' },
        'metabase-clojure-review': { repo: 'metabase/metabase', author: 'Metabase' },
        'metabase-clojure-write': { repo: 'metabase/metabase', author: 'Metabase' },
        'metabase-docs-review': { repo: 'metabase/metabase', author: 'Metabase' },
        'metabase-docs-write': { repo: 'metabase/metabase', author: 'Metabase' },
        'metabase-typescript-review': { repo: 'metabase/metabase', author: 'Metabase' },
        'metabase-typescript-write': { repo: 'metabase/metabase', author: 'Metabase' },
        // tldraw skills
        'tldraw-write-docs': { repo: 'tldraw/tldraw', author: 'tldraw' },
        'tldraw-write-e2e-tests': { repo: 'tldraw/tldraw', author: 'tldraw' },
        'tldraw-write-example': { repo: 'tldraw/tldraw', author: 'tldraw' },
        'tldraw-write-unit-tests': { repo: 'tldraw/tldraw', author: 'tldraw' },
        'tldraw-write-issue': { repo: 'tldraw/tldraw', author: 'tldraw' },
        'tldraw-write-pr': { repo: 'tldraw/tldraw', author: 'tldraw' },
        // 33 JS Concepts skills
        'js-concept-workflow': { repo: 'leonardomso/33-js-concepts', author: '33 JS Concepts' },
        'js-fact-check': { repo: 'leonardomso/33-js-concepts', author: '33 JS Concepts' },
        'js-resource-curator': { repo: 'leonardomso/33-js-concepts', author: '33 JS Concepts' },
        'js-seo-review': { repo: 'leonardomso/33-js-concepts', author: '33 JS Concepts' },
        'js-test-writer': { repo: 'leonardomso/33-js-concepts', author: '33 JS Concepts' },
        'js-write-concept': { repo: 'leonardomso/33-js-concepts', author: '33 JS Concepts' },
        // Anthropic frontend-design skill
        'frontend-design': { repo: 'anthropics/claude-code', author: 'Anthropic' },
        // Context7 skills
        'context7-docs-lookup': { repo: 'upstash/context7', author: 'Upstash' },
        // browser-use skills
        'browser-use': { repo: 'browser-use/browser-use', author: 'browser-use' },
        // Gemini CLI skills
        'gemini-code-reviewer': { repo: 'google-gemini/gemini-cli', author: 'Google' },
        // Agno skills
        'agno-code-review': { repo: 'agno-agi/agno', author: 'Agno' },
        'agno-git-workflow': { repo: 'agno-agi/agno', author: 'Agno' },
        // Bit CLI skills
        'bit-cli': { repo: 'teambit/bit', author: 'Bit' },
        // RustFS skills
        'rustfs-coding-guidelines': { repo: 'rustfs/rustfs', author: 'RustFS' },
        'rustfs-rust-daily': { repo: 'rustfs/rustfs', author: 'RustFS' },
        // Claude Flow skills
        'claude-flow-skill-builder': { repo: 'ruvnet/claude-flow', author: 'ruvnet' },
        'claude-flow-pair-programming': { repo: 'ruvnet/claude-flow', author: 'ruvnet' },
      };

      const mapping = repoMappings[skillId];
      let repoUrl = 'https://github.com/anthropics/skills';
      let sourceUrl = `https://github.com/anthropics/skills/tree/main/skills/${skillId}`;
      let author = 'Anthropic';

      if (mapping) {
        repoUrl = `https://github.com/${mapping.repo}`;
        sourceUrl = `https://github.com/${mapping.repo}`;
        author = mapping.author;
      }

      const skillData = {
        id: skillId,
        title: enParsed.name || skillId,
        title_ko: koParsed.name || skillId,
        description: enParsed.description,
        description_ko: koParsed.description,
        content: enContent,
        content_ko: koContent,
        source_url: sourceUrl,
        repo_url: repoUrl,
        author: author,
        license: 'MIT',
      };

      console.log(`Processing ${skillId}...`);
      console.log(`  EN: ${enParsed.name || '(none)'}`);
      console.log(`  KO: ${koParsed.name || '(none)'}`);

      const result = await addOrUpdateSkill(skillData);

      if (result.message === 'Skill created') {
        console.log(`  ✅ Created\n`);
        created++;
      } else {
        console.log(`  ✅ Updated\n`);
        updated++;
      }
    } catch (error) {
      console.error(`  ❌ Error: ${error.message}\n`);
      failed++;
    }
  }

  console.log('─'.repeat(50));
  console.log(`\n✅ Created: ${created}`);
  console.log(`✅ Updated: ${updated}`);
  console.log(`❌ Failed: ${failed}`);
}

main().catch(console.error);
