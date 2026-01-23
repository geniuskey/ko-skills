#!/usr/bin/env node

/**
 * Generate static JSON data files from local markdown skills
 * for GitHub Pages deployment
 *
 * Usage: node scripts/generate-static-data.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SKILLS_EN_DIR = path.join(__dirname, '..', 'data', 'skills-en');
const SKILLS_KO_DIR = path.join(__dirname, '..', 'data', 'skills-ko');
const OUTPUT_DIR = path.join(__dirname, '..', 'apps', 'web', 'public', 'data');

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

  return { name, description, body, frontmatter };
}

// Repository mappings (same as add-local-skills.js)
const repoMappings = {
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
  'create-pr': { repo: 'n8n-io/n8n', author: 'n8n' },
  'prompt-lookup': { repo: 'f/awesome-chatgpt-prompts', author: 'prompts.chat' },
  'skill-lookup': { repo: 'f/awesome-chatgpt-prompts', author: 'prompts.chat' },
  'nextjs-cache-components': { repo: 'vercel/next.js', author: 'Vercel' },
  'nextjs-update-docs': { repo: 'vercel/next.js', author: 'Vercel' },
  'electron-chromium-upgrade': { repo: 'electron/electron', author: 'Electron' },
  'bun-file-io': { repo: 'oven-sh/bun', author: 'Oven' },
  'sentry-migration': { repo: 'getsentry/sentry', author: 'Sentry' },
  'payload-translations': { repo: 'payloadcms/payload', author: 'Payload' },
  'context7-docs-lookup': { repo: 'upstash/context7', author: 'Upstash' },
  'ghost-database-migration': { repo: 'TryGhost/Ghost', author: 'Ghost' },
  'gemini-skill-creator': { repo: 'anthropics/claude-code', author: 'Google' },
  'dify-component-refactoring': { repo: 'langgenius/dify', author: 'Dify' },
  'dify-frontend-code-review': { repo: 'langgenius/dify', author: 'Dify' },
  'dify-frontend-testing': { repo: 'langgenius/dify', author: 'Dify' },
  'dify-orpc-contract-first': { repo: 'langgenius/dify', author: 'Dify' },
  'vercel-react-best-practices': { repo: 'vercel/next.js', author: 'Vercel' },
  'web-design-guidelines': { repo: 'vercel/next.js', author: 'Vercel' },
  'metabase-malli-schemas': { repo: 'metabase/metabase', author: 'Metabase' },
  'metabase-analytics-events': { repo: 'metabase/metabase', author: 'Metabase' },
  'metabase-clojure-review': { repo: 'metabase/metabase', author: 'Metabase' },
  'metabase-clojure-write': { repo: 'metabase/metabase', author: 'Metabase' },
  'metabase-docs-review': { repo: 'metabase/metabase', author: 'Metabase' },
  'metabase-docs-write': { repo: 'metabase/metabase', author: 'Metabase' },
  'metabase-typescript-review': { repo: 'metabase/metabase', author: 'Metabase' },
  'metabase-typescript-write': { repo: 'metabase/metabase', author: 'Metabase' },
  'tldraw-write-docs': { repo: 'tldraw/tldraw', author: 'tldraw' },
  'tldraw-write-e2e-tests': { repo: 'tldraw/tldraw', author: 'tldraw' },
  'tldraw-write-example': { repo: 'tldraw/tldraw', author: 'tldraw' },
  'tldraw-write-unit-tests': { repo: 'tldraw/tldraw', author: 'tldraw' },
  'tldraw-write-issue': { repo: 'tldraw/tldraw', author: 'tldraw' },
  'tldraw-write-pr': { repo: 'tldraw/tldraw', author: 'tldraw' },
  'js-concept-workflow': { repo: 'leonardomso/33-js-concepts', author: '33 JS Concepts' },
  'js-fact-check': { repo: 'leonardomso/33-js-concepts', author: '33 JS Concepts' },
  'js-resource-curator': { repo: 'leonardomso/33-js-concepts', author: '33 JS Concepts' },
  'js-seo-review': { repo: 'leonardomso/33-js-concepts', author: '33 JS Concepts' },
  'js-test-writer': { repo: 'leonardomso/33-js-concepts', author: '33 JS Concepts' },
  'js-write-concept': { repo: 'leonardomso/33-js-concepts', author: '33 JS Concepts' },
  'frontend-design': { repo: 'anthropics/claude-code', author: 'Anthropic' },
  'browser-use': { repo: 'browser-use/browser-use', author: 'browser-use' },
  'gemini-code-reviewer': { repo: 'google-gemini/gemini-cli', author: 'Google' },
  'agno-code-review': { repo: 'agno-agi/agno', author: 'Agno' },
  'agno-git-workflow': { repo: 'agno-agi/agno', author: 'Agno' },
  'bit-cli': { repo: 'teambit/bit', author: 'Bit' },
  'rustfs-coding-guidelines': { repo: 'rustfs/rustfs', author: 'RustFS' },
  'rustfs-rust-daily': { repo: 'rustfs/rustfs', author: 'RustFS' },
  'claude-flow-skill-builder': { repo: 'ruvnet/claude-flow', author: 'ruvnet' },
  'claude-flow-pair-programming': { repo: 'ruvnet/claude-flow', author: 'ruvnet' },
};

function main() {
  console.log('Generating static data for GitHub Pages...\n');

  // Ensure output directory exists
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  // Get all skill files
  const enFiles = fs.existsSync(SKILLS_EN_DIR)
    ? fs.readdirSync(SKILLS_EN_DIR).filter(f => f.endsWith('.md'))
    : [];
  const koFiles = fs.existsSync(SKILLS_KO_DIR)
    ? fs.readdirSync(SKILLS_KO_DIR).filter(f => f.endsWith('.md'))
    : [];

  // Create a map of all skills
  const skillIds = new Set([
    ...enFiles.map(f => path.basename(f, '.md')),
    ...koFiles.map(f => path.basename(f, '.md'))
  ]);

  console.log(`Found ${skillIds.size} unique skills\n`);

  const skills = [];
  const skillDetails = {};
  const now = new Date().toISOString();

  for (const skillId of skillIds) {
    const enPath = path.join(SKILLS_EN_DIR, `${skillId}.md`);
    const koPath = path.join(SKILLS_KO_DIR, `${skillId}.md`);

    let enContent = null;
    let koContent = null;
    let enParsed = { name: null, description: null, body: null };
    let koParsed = { name: null, description: null, body: null };

    if (fs.existsSync(enPath)) {
      enContent = fs.readFileSync(enPath, 'utf-8');
      enParsed = parseMarkdown(enContent);
    }

    if (fs.existsSync(koPath)) {
      koContent = fs.readFileSync(koPath, 'utf-8');
      koParsed = parseMarkdown(koContent);
    }

    // Determine source URL and author
    const mapping = repoMappings[skillId];
    let repoUrl = 'https://github.com/anthropics/skills';
    let sourceUrl = `https://github.com/anthropics/skills/tree/main/skills/${skillId}`;
    let author = 'Anthropic';

    if (mapping) {
      repoUrl = `https://github.com/${mapping.repo}`;
      sourceUrl = `https://github.com/${mapping.repo}`;
      author = mapping.author;
    }

    const skill = {
      id: skillId,
      title: enParsed.name || skillId,
      title_ko: koParsed.name || skillId,
      description: enParsed.description,
      description_ko: koParsed.description,
      source_url: sourceUrl,
      repo_url: repoUrl,
      author: author,
      license: 'MIT',
      stars: 0,
      last_updated_at: now,
      language_declared: 'ko',
      is_korean: true,
      content_hash: null,
      created_at: now,
      updated_at: now,
    };

    // For list view (without content)
    skills.push(skill);

    // For detail view (with content)
    skillDetails[skillId] = {
      ...skill,
      content: enContent,
      content_ko: koContent,
      tags: [],
      notes: [],
    };

    console.log(`Processed: ${skillId}`);
  }

  // Sort by title_ko
  skills.sort((a, b) => (a.title_ko || a.title).localeCompare(b.title_ko || b.title, 'ko'));

  // Generate repo list
  const repoMap = new Map();
  for (const skill of skills) {
    const repoUrl = skill.repo_url;
    if (!repoMap.has(repoUrl)) {
      repoMap.set(repoUrl, {
        repo_url: repoUrl,
        repo_name: repoUrl.replace('https://github.com/', ''),
        skill_count: 0,
        total_stars: 0,
      });
    }
    const repo = repoMap.get(repoUrl);
    repo.skill_count++;
    repo.total_stars += skill.stars;
  }
  const repos = Array.from(repoMap.values()).sort((a, b) => b.skill_count - a.skill_count);

  // Write skills list
  const skillsListOutput = {
    data: skills,
    pagination: {
      page: 1,
      limit: skills.length,
      total: skills.length,
      totalPages: 1,
    },
  };
  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'skills.json'),
    JSON.stringify(skillsListOutput, null, 2)
  );

  // Write individual skill details
  const skillsDir = path.join(OUTPUT_DIR, 'skills');
  if (!fs.existsSync(skillsDir)) {
    fs.mkdirSync(skillsDir, { recursive: true });
  }

  for (const [skillId, detail] of Object.entries(skillDetails)) {
    fs.writeFileSync(
      path.join(skillsDir, `${skillId}.json`),
      JSON.stringify({ data: detail }, null, 2)
    );
  }

  // Write repos list
  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'repos.json'),
    JSON.stringify({ data: repos }, null, 2)
  );

  console.log('\n---');
  console.log(`Generated ${skills.length} skills`);
  console.log(`Output directory: ${OUTPUT_DIR}`);
  console.log('Files:');
  console.log('  - skills.json (list)');
  console.log(`  - skills/*.json (${Object.keys(skillDetails).length} detail files)`);
  console.log('  - repos.json');
}

main();
