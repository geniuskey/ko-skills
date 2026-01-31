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

/**
 * Recursively find all .md files in a directory
 * Returns array of { slug, filePath, repo } objects
 */
function findSkillFiles(baseDir) {
  const results = [];

  function scanDir(dir, repoPath = '') {
    if (!fs.existsSync(dir)) return;

    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        // Build repo path as we go deeper (owner/repo format)
        const newRepoPath = repoPath ? `${repoPath}/${entry.name}` : entry.name;
        scanDir(fullPath, newRepoPath);
      } else if (entry.isFile() && entry.name.endsWith('.md')) {
        const slug = path.basename(entry.name, '.md');
        results.push({
          slug,
          filePath: fullPath,
          repo: repoPath || null,
        });
      }
    }
  }

  scanDir(baseDir);
  return results;
}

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
  // obra/superpowers
  'superpowers-brainstorming': { repo: 'obra/superpowers', author: 'Jesse Vincent' },
  'superpowers-dispatching-parallel-agents': { repo: 'obra/superpowers', author: 'Jesse Vincent' },
  'superpowers-executing-plans': { repo: 'obra/superpowers', author: 'Jesse Vincent' },
  'superpowers-finishing-branch': { repo: 'obra/superpowers', author: 'Jesse Vincent' },
  'superpowers-tdd': { repo: 'obra/superpowers', author: 'Jesse Vincent' },
  'superpowers-systematic-debugging': { repo: 'obra/superpowers', author: 'Jesse Vincent' },
  'superpowers-verification': { repo: 'obra/superpowers', author: 'Jesse Vincent' },
  'superpowers-git-worktrees': { repo: 'obra/superpowers', author: 'Jesse Vincent' },
  'superpowers-writing-plans': { repo: 'obra/superpowers', author: 'Jesse Vincent' },
  'superpowers-subagent-development': { repo: 'obra/superpowers', author: 'Jesse Vincent' },
  'superpowers-code-review': { repo: 'obra/superpowers', author: 'Jesse Vincent' },
  // cockroachdb/cockroach
  'cockroachdb-backport-assistant': { repo: 'cockroachdb/cockroach', author: 'CockroachDB' },
  'cockroachdb-commit-helper': { repo: 'cockroachdb/cockroach', author: 'CockroachDB' },
  // anthropics/claude-cookbooks
  'anthropic-cookbook-audit': { repo: 'anthropics/claude-cookbooks', author: 'Anthropic' },
  // remotion-dev/remotion
  'remotion-make-pr': { repo: 'remotion-dev/remotion', author: 'Remotion' },
  'remotion-web-renderer-test': { repo: 'remotion-dev/remotion', author: 'Remotion' },
  'remotion-writing-docs': { repo: 'remotion-dev/remotion', author: 'Remotion' },
  // nrwl/nx
  'nx-run-generator': { repo: 'nrwl/nx', author: 'Nx' },
  // srbhr/Resume-Matcher
  'resume-matcher-design-principles': { repo: 'srbhr/Resume-Matcher', author: 'Resume Matcher' },
  'resume-matcher-fastapi': { repo: 'srbhr/Resume-Matcher', author: 'Resume Matcher' },
  'resume-matcher-nextjs-performance': { repo: 'srbhr/Resume-Matcher', author: 'Resume Matcher' },
  'resume-matcher-tailwind-patterns': { repo: 'srbhr/Resume-Matcher', author: 'Resume Matcher' },
  'resume-matcher-navigator': { repo: 'srbhr/Resume-Matcher', author: 'Resume Matcher' },
  // supabase/agent-skills
  'supabase-postgres-best-practices': { repo: 'supabase/agent-skills', author: 'Supabase' },
  // vercel-labs/skills
  'find-skills': { repo: 'vercel-labs/skills', author: 'Vercel' },
  // vercel-labs/agent-skills
  'composition-patterns': { repo: 'vercel-labs/agent-skills', author: 'Vercel' },
  'react-best-practices': { repo: 'vercel-labs/agent-skills', author: 'Vercel' },
  'react-native-skills': { repo: 'vercel-labs/agent-skills', author: 'Vercel' },
  'web-design-guidelines': { repo: 'vercel-labs/agent-skills', author: 'Vercel' },
  'vercel-deploy': { repo: 'vercel-labs/agent-skills', author: 'Vercel' },
  // remotion-dev/skills
  'remotion': { repo: 'remotion-dev/skills', author: 'Remotion' },
  // antfu/skills
  'vue': { repo: 'antfu/skills', author: 'Anthony Fu' },
  'nuxt': { repo: 'antfu/skills', author: 'Anthony Fu' },
  'vite': { repo: 'antfu/skills', author: 'Anthony Fu' },
  'vitest': { repo: 'antfu/skills', author: 'Anthony Fu' },
  'pinia': { repo: 'antfu/skills', author: 'Anthony Fu' },
  'unocss': { repo: 'antfu/skills', author: 'Anthony Fu' },
  // coreyhaines31/marketingskills
  'seo-audit': { repo: 'coreyhaines31/marketingskills', author: 'Corey Haines' },
  'copywriting': { repo: 'coreyhaines31/marketingskills', author: 'Corey Haines' },
  // antfu/skills - additional
  'slidev': { repo: 'antfu/skills', author: 'Anthony Fu' },
  'pnpm': { repo: 'antfu/skills', author: 'Anthony Fu' },
  'turborepo': { repo: 'antfu/skills', author: 'Anthony Fu' },
  'vitepress': { repo: 'antfu/skills', author: 'Anthony Fu' },
  // OthmanAdi/planning-with-files
  'planning-with-files': { repo: 'OthmanAdi/planning-with-files', author: 'Othman Adi' },
  // kepano/obsidian-skills
  'obsidian-markdown': { repo: 'kepano/obsidian-skills', author: 'Steph Ango' },
  // anthropics/skills
  'frontend-design': { repo: 'anthropics/skills', author: 'Anthropic' },
  'mcp-builder': { repo: 'anthropics/skills', author: 'Anthropic' },
  'webapp-testing': { repo: 'anthropics/skills', author: 'Anthropic' },
  'pdf': { repo: 'anthropics/skills', author: 'Anthropic' },
  'skill-creator': { repo: 'anthropics/skills', author: 'Anthropic' },
  'docx': { repo: 'anthropics/skills', author: 'Anthropic' },
  'xlsx': { repo: 'anthropics/skills', author: 'Anthropic' },
  'pptx': { repo: 'anthropics/skills', author: 'Anthropic' },
  'canvas-design': { repo: 'anthropics/skills', author: 'Anthropic' },
  'algorithmic-art': { repo: 'anthropics/skills', author: 'Anthropic' },
};

// Default repo for skills without explicit mapping
const DEFAULT_REPO = 'anthropics/skills';

// Tag mappings for skills
const skillTags = {
  // Code Review
  'agno-code-review': ['코드리뷰', 'Python'],
  'dify-frontend-code-review': ['코드리뷰', 'Frontend'],
  'gemini-code-reviewer': ['코드리뷰'],
  'metabase-clojure-review': ['코드리뷰', 'Clojure'],
  'metabase-typescript-review': ['코드리뷰', 'TypeScript'],
  'web-design-reviewer': ['코드리뷰', '디자인'],

  // Documentation
  'metabase-docs-review': ['문서', '리뷰'],
  'metabase-docs-write': ['문서', '작성'],
  'tldraw-write-docs': ['문서', '작성'],
  'nextjs-update-docs': ['문서', 'Next.js'],
  'microsoft-docs': ['문서', 'Microsoft'],
  'context7-docs-lookup': ['문서', '검색'],

  // Testing
  'copilot-webapp-testing': ['테스트', 'Web'],
  'webapp-testing': ['테스트', 'Web'],
  'dify-frontend-testing': ['테스트', 'Frontend'],
  'tldraw-write-e2e-tests': ['테스트', 'E2E'],
  'tldraw-write-unit-tests': ['테스트', '단위테스트'],
  'js-test-writer': ['테스트', 'JavaScript'],

  // Git & PR
  'create-pr': ['Git', 'PR'],
  'tldraw-write-pr': ['Git', 'PR'],
  'tldraw-write-issue': ['Git', 'Issue'],
  'agno-git-workflow': ['Git', '워크플로우'],
  'github-issues': ['Git', 'Issue'],

  // Frontend & Design
  'frontend-design': ['Frontend', '디자인'],
  'web-design-guidelines': ['Frontend', '디자인'],
  'canvas-design': ['디자인', 'Canvas'],
  'brand-guidelines': ['디자인', '브랜딩'],
  'theme-factory': ['디자인', '테마'],
  'vercel-react-best-practices': ['Frontend', 'React'],
  'dify-component-refactoring': ['Frontend', '리팩토링'],

  // Office & Documents
  'pdf': ['문서', 'PDF'],
  'docx': ['문서', 'Word'],
  'xlsx': ['문서', 'Excel'],
  'pptx': ['문서', 'PowerPoint'],
  'doc-coauthoring': ['문서', '협업'],

  // Prompts & Skills
  'prompt-lookup': ['프롬프트', '검색'],
  'skill-lookup': ['스킬', '검색'],
  'find-skills': ['스킬', '검색', 'CLI'],
  'composition-patterns': ['React', '아키텍처', 'Frontend'],
  'react-best-practices': ['React', 'Next.js', '성능'],
  'react-native-skills': ['React Native', 'Expo', '모바일'],
  'web-design-guidelines': ['디자인', 'UI', '코드리뷰'],
  'vercel-deploy': ['Vercel', '배포', '클라우드'],
  'remotion': ['Remotion', '비디오', 'React', '애니메이션'],
  // antfu/skills - Vue ecosystem
  'vue': ['Vue', 'Frontend', 'Composition API'],
  'nuxt': ['Nuxt', 'Vue', 'SSR', 'Full-stack'],
  'vite': ['Vite', '빌드', 'Frontend'],
  'vitest': ['Vitest', '테스트', 'Vite'],
  'pinia': ['Pinia', 'Vue', '상태관리'],
  'unocss': ['UnoCSS', 'CSS', 'Tailwind'],
  // coreyhaines31/marketingskills
  'seo-audit': ['SEO', '마케팅', '감사'],
  'copywriting': ['카피라이팅', '마케팅', '콘텐츠'],
  // antfu/skills - additional
  'slidev': ['Slidev', '프레젠테이션', 'Vue'],
  'pnpm': ['pnpm', '패키지매니저', 'Node.js'],
  'turborepo': ['Turborepo', '모노레포', '빌드'],
  'vitepress': ['VitePress', '문서화', 'Vite'],
  // OthmanAdi/planning-with-files
  'planning-with-files': ['계획', '워크플로우', '프로젝트관리'],
  // kepano/obsidian-skills
  'obsidian-markdown': ['Obsidian', 'Markdown', '노트테이킹'],
  // anthropics/skills
  'frontend-design': ['프론트엔드', '디자인', 'UI/UX', 'CSS'],
  'mcp-builder': ['MCP', 'API', 'TypeScript', '통합'],
  'webapp-testing': ['테스트', 'Playwright', '자동화', 'QA'],
  'pdf': ['PDF', '문서', 'Python'],
  'skill-creator': ['스킬', '생성', 'Claude'],
  'docx': ['Word', '문서', 'Office'],
  'xlsx': ['Excel', '스프레드시트', '데이터'],
  'pptx': ['PowerPoint', '프레젠테이션', 'Office'],
  'canvas-design': ['디자인', '아트', '비주얼'],
  'algorithmic-art': ['아트', '제너레이티브', 'p5.js', 'JavaScript'],
  'gemini-skill-creator': ['스킬', '생성'],
  'claude-flow-skill-builder': ['스킬', '생성'],

  // Database & Backend
  'ghost-database-migration': ['데이터베이스', '마이그레이션'],
  'sentry-migration': ['마이그레이션', '모니터링'],
  'metabase-malli-schemas': ['데이터베이스', '스키마'],
  'metabase-analytics-events': ['분석', '이벤트'],
  'snowflake-semanticview': ['데이터베이스', 'Snowflake'],

  // Azure & Cloud
  'azure-resource-visualizer': ['Azure', '클라우드'],
  'azure-role-selector': ['Azure', '클라우드'],
  'azure-static-web-apps': ['Azure', 'Web'],
  'appinsights-instrumentation': ['Azure', '모니터링'],

  // JavaScript & Concepts
  'js-concept-workflow': ['JavaScript', '학습'],
  'js-fact-check': ['JavaScript', '학습'],
  'js-resource-curator': ['JavaScript', '리소스'],
  'js-seo-review': ['JavaScript', 'SEO'],
  'js-write-concept': ['JavaScript', '작성'],

  // Automation & Browser
  'browser-use': ['자동화', '브라우저'],
  'slack-gif-creator': ['자동화', 'Slack'],
  'internal-comms': ['자동화', '커뮤니케이션'],

  // Build & Tools
  'bun-file-io': ['빌드', 'Bun'],
  'electron-chromium-upgrade': ['빌드', 'Electron'],
  'nextjs-cache-components': ['빌드', 'Next.js'],
  'bit-cli': ['빌드', 'CLI'],
  'nuget-manager': ['빌드', 'NuGet'],

  // Code Writing
  'metabase-clojure-write': ['작성', 'Clojure'],
  'metabase-typescript-write': ['작성', 'TypeScript'],
  'tldraw-write-example': ['작성', '예제'],
  'rustfs-coding-guidelines': ['작성', 'Rust'],
  'rustfs-rust-daily': ['작성', 'Rust'],

  // VS Code & Extensions
  'vscode-ext-commands': ['VSCode', '확장'],
  'vscode-ext-localization': ['VSCode', '다국어'],
  'microsoft-code-reference': ['VSCode', '레퍼런스'],

  // MCP & AI
  'mcp-builder': ['MCP', 'AI'],
  'claude-flow-pair-programming': ['AI', '페어프로그래밍'],
  'dify-orpc-contract-first': ['API', 'Contract'],

  // Others
  'algorithmic-art': ['아트', '알고리즘'],
  'web-artifacts-builder': ['Web', '빌더'],
  'payload-translations': ['다국어', 'CMS'],

  // obra/superpowers
  'superpowers-brainstorming': ['브레인스토밍', '디자인'],
  'superpowers-dispatching-parallel-agents': ['에이전트', '병렬처리'],
  'superpowers-executing-plans': ['계획', '실행'],
  'superpowers-finishing-branch': ['Git', '브랜치'],
  'superpowers-tdd': ['테스트', 'TDD'],
  'superpowers-systematic-debugging': ['디버깅', '분석'],
  'superpowers-verification': ['검증', '완료'],
  'superpowers-git-worktrees': ['Git', 'Worktree'],
  'superpowers-writing-plans': ['계획', '작성'],
  'superpowers-subagent-development': ['에이전트', '개발'],
  'superpowers-code-review': ['코드리뷰', '피드백'],

  // cockroachdb/cockroach
  'cockroachdb-backport-assistant': ['Git', 'Backport'],
  'cockroachdb-commit-helper': ['Git', 'Commit'],

  // anthropics/claude-cookbooks
  'anthropic-cookbook-audit': ['문서', '감사'],

  // remotion-dev/remotion
  'remotion-make-pr': ['Git', 'PR'],
  'remotion-web-renderer-test': ['테스트', '비디오'],
  'remotion-writing-docs': ['문서', '작성'],

  // nrwl/nx
  'nx-run-generator': ['빌드', 'Nx'],

  // srbhr/Resume-Matcher
  'resume-matcher-design-principles': ['디자인', 'UI'],
  'resume-matcher-fastapi': ['Python', 'FastAPI'],
  'resume-matcher-nextjs-performance': ['Next.js', '성능'],
  'resume-matcher-tailwind-patterns': ['Tailwind', 'CSS'],
  'resume-matcher-navigator': ['탐색', '구조'],
  // supabase/agent-skills
  'supabase-postgres-best-practices': ['데이터베이스', 'PostgreSQL', 'Supabase'],
};

// Infer tags from skill ID if not explicitly mapped
function inferTags(skillId, description) {
  const tags = [];
  const id = skillId.toLowerCase();
  const desc = (description || '').toLowerCase();

  // Category inference
  if (id.includes('review') || desc.includes('review')) tags.push('리뷰');
  if (id.includes('test') || desc.includes('test')) tags.push('테스트');
  if (id.includes('doc') || desc.includes('document')) tags.push('문서');
  if (id.includes('write') || desc.includes('write')) tags.push('작성');
  if (id.includes('design') || desc.includes('design')) tags.push('디자인');
  if (id.includes('pr') || id.includes('git')) tags.push('Git');

  return [...new Set(tags)]; // Remove duplicates
}

// Fallback star counts for popular repositories (updated Jan 2026)
// Used when GitHub API rate limits are hit
const FALLBACK_STARS = {
  'n8n-io/n8n': 170800,
  'f/awesome-chatgpt-prompts': 120000,
  'vercel/next.js': 132000,
  'electron/electron': 116000,
  'oven-sh/bun': 78000,
  'getsentry/sentry': 42000,
  'payloadcms/payload': 35000,
  'TryGhost/Ghost': 48000,
  'langgenius/dify': 95000,
  'metabase/metabase': 42000,
  'tldraw/tldraw': 40000,
  'leonardomso/33-js-concepts': 65000,
  'browser-use/browser-use': 25000,
  'google-gemini/gemini-cli': 5000,
  'agno-agi/agno': 3000,
  'teambit/bit': 18000,
  'anthropics/skills': 59400,
  'anthropics/claude-code': 35000,
  'github/awesome-copilot': 2000,
  'upstash/context7': 1000,
  'ruvnet/claude-flow': 500,
  'rustfs/rustfs': 100,
  'obra/superpowers': 500,
  'cockroachdb/cockroach': 30000,
  'anthropics/claude-cookbooks': 3000,
  'remotion-dev/remotion': 22000,
  'nrwl/nx': 25000,
  'srbhr/Resume-Matcher': 6000,
  'supabase/agent-skills': 500,
  'vercel-labs/skills': 3700,
  'vercel-labs/agent-skills': 18000,
  'remotion-dev/skills': 500,
  'antfu/skills': 2430,
  'coreyhaines31/marketingskills': 5443,
  'OthmanAdi/planning-with-files': 11910,
  'kepano/obsidian-skills': 8750,
};

/**
 * Fetch GitHub stars for a repository
 */
async function fetchGitHubStars(repoFullName) {
  try {
    const response = await fetch(`https://api.github.com/repos/${repoFullName}`, {
      headers: {
        'Accept': 'application/vnd.github.v3+json',
        'User-Agent': 'ko-skills-generator',
        ...(process.env.GITHUB_TOKEN ? { 'Authorization': `token ${process.env.GITHUB_TOKEN}` } : {}),
      },
    });

    if (!response.ok) {
      // Use fallback if API fails
      const fallback = FALLBACK_STARS[repoFullName];
      if (fallback) {
        console.log(`  ${repoFullName}: ${fallback.toLocaleString()} stars (fallback)`);
        return fallback;
      }
      console.warn(`  Warning: Could not fetch stars for ${repoFullName} (${response.status})`);
      return 0;
    }

    const data = await response.json();
    return data.stargazers_count || 0;
  } catch (error) {
    // Use fallback on error
    const fallback = FALLBACK_STARS[repoFullName];
    if (fallback) {
      console.log(`  ${repoFullName}: ${fallback.toLocaleString()} stars (fallback)`);
      return fallback;
    }
    console.warn(`  Warning: Error fetching stars for ${repoFullName}:`, error.message);
    return 0;
  }
}

/**
 * Fetch stars for all unique repositories
 */
async function fetchAllRepoStars() {
  // Collect unique repos
  const uniqueRepos = new Set([DEFAULT_REPO]);
  for (const mapping of Object.values(repoMappings)) {
    uniqueRepos.add(mapping.repo);
  }

  console.log(`\nFetching GitHub stars for ${uniqueRepos.size} repositories...\n`);

  const starsMap = new Map();

  for (const repo of uniqueRepos) {
    const stars = await fetchGitHubStars(repo);
    starsMap.set(repo, stars);
    console.log(`  ${repo}: ${stars.toLocaleString()} stars`);

    // Small delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  return starsMap;
}

async function main() {
  console.log('Generating static data for GitHub Pages...\n');

  // Fetch GitHub stars first
  const repoStarsMap = await fetchAllRepoStars();

  // Ensure output directory exists
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  // Get all skill files from nested directory structure (owner/repo/skill.md)
  const enSkillFiles = findSkillFiles(SKILLS_EN_DIR);
  const koSkillFiles = findSkillFiles(SKILLS_KO_DIR);

  // Create maps for quick lookup by slug
  const enFileMap = new Map(enSkillFiles.map(f => [f.slug, f]));
  const koFileMap = new Map(koSkillFiles.map(f => [f.slug, f]));

  // Get all unique slugs
  const skillSlugs = new Set([
    ...enSkillFiles.map(f => f.slug),
    ...koSkillFiles.map(f => f.slug)
  ]);

  console.log(`\nProcessing ${skillSlugs.size} skills...\n`);

  const skills = [];
  const skillDetails = {};
  const now = new Date().toISOString();

  // First pass: collect all skills with stars for sorting
  const skillsTemp = [];

  for (const slug of skillSlugs) {
    const enFileInfo = enFileMap.get(slug);
    const koFileInfo = koFileMap.get(slug);

    let enContent = null;
    let koContent = null;
    let enParsed = { name: null, description: null, body: null };
    let koParsed = { name: null, description: null, body: null };

    if (enFileInfo) {
      enContent = fs.readFileSync(enFileInfo.filePath, 'utf-8');
      enParsed = parseMarkdown(enContent);
    }

    if (koFileInfo) {
      koContent = fs.readFileSync(koFileInfo.filePath, 'utf-8');
      koParsed = parseMarkdown(koContent);
    }

    // Determine source URL and author from repoMappings or directory structure
    const mapping = repoMappings[slug];
    // Use repo from directory structure if available, otherwise fall back to mapping
    const detectedRepo = enFileInfo?.repo || koFileInfo?.repo;
    let repoName = detectedRepo || (mapping ? mapping.repo : DEFAULT_REPO);
    let repoUrl = `https://github.com/${repoName}`;
    let sourceUrl = repoName === DEFAULT_REPO
      ? `https://github.com/${DEFAULT_REPO}/tree/main/skills/${slug}`
      : `https://github.com/${repoName}`;
    let author = mapping?.author || repoName.split('/')[0];

    // Get stars from the fetched data
    const stars = repoStarsMap.get(repoName) || 0;

    // Get tags - use explicit mapping or infer from ID/description
    const tags = skillTags[slug] || inferTags(slug, enParsed.description || koParsed.description);

    skillsTemp.push({
      slug,
      enContent,
      koContent,
      enParsed,
      koParsed,
      sourceUrl,
      repoUrl,
      repoName,
      author,
      stars,
      tags,
    });
  }

  // Sort by stars (descending), then by title_ko for consistent ID assignment
  skillsTemp.sort((a, b) => {
    if (b.stars !== a.stars) return b.stars - a.stars;
    const aTitle = a.koParsed.name || a.enParsed.name || a.slug;
    const bTitle = b.koParsed.name || b.enParsed.name || b.slug;
    return aTitle.localeCompare(bTitle, 'ko');
  });

  // Second pass: assign incremental IDs based on sorted order
  let nextId = 1;

  for (const item of skillsTemp) {
    const { slug, enContent, koContent, enParsed, koParsed, sourceUrl, repoUrl, author, stars, tags } = item;

    const skill = {
      id: nextId,
      slug: slug,
      title: enParsed.name || slug,
      title_ko: koParsed.name || slug,
      description: enParsed.description,
      description_ko: koParsed.description,
      source_url: sourceUrl,
      repo_url: repoUrl,
      author: author,
      license: 'MIT',
      stars: stars,
      tags: tags,
      last_updated_at: now,
      language_declared: 'ko',
      is_korean: true,
      content_hash: null,
      created_at: now,
      updated_at: now,
    };

    // For list view (without content)
    skills.push(skill);

    // For detail view (with content) - use numeric ID as key
    skillDetails[nextId] = {
      ...skill,
      content: enContent,
      content_ko: koContent,
      notes: [],
    };

    console.log(`  [${nextId}] ${slug}: ${stars.toLocaleString()} stars (${author}) [${tags.join(', ')}]`);
    nextId++;
  }

  // Skills are already sorted from the temp array

  // Generate repo list
  const repoMap = new Map();
  for (const skill of skills) {
    const repoUrl = skill.repo_url;
    if (!repoMap.has(repoUrl)) {
      const repoName = repoUrl.replace('https://github.com/', '');
      repoMap.set(repoUrl, {
        repo_url: repoUrl,
        repo_name: repoName,
        skill_count: 0,
        total_stars: repoStarsMap.get(repoName) || 0,
      });
    }
    const repo = repoMap.get(repoUrl);
    repo.skill_count++;
  }
  const repos = Array.from(repoMap.values()).sort((a, b) => b.total_stars - a.total_stars);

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

  // Clean up old skill files first
  const existingFiles = fs.readdirSync(skillsDir);
  for (const file of existingFiles) {
    fs.unlinkSync(path.join(skillsDir, file));
  }

  for (const [id, detail] of Object.entries(skillDetails)) {
    fs.writeFileSync(
      path.join(skillsDir, `${id}.json`),
      JSON.stringify({ data: detail }, null, 2)
    );
  }

  // Write repos list
  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'repos.json'),
    JSON.stringify({ data: repos }, null, 2)
  );

  // Generate tags list with counts
  const tagMap = new Map();
  for (const skill of skills) {
    for (const tag of skill.tags || []) {
      tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
    }
  }
  const tags = Array.from(tagMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'tags.json'),
    JSON.stringify({ data: tags }, null, 2)
  );

  console.log('\n' + '─'.repeat(50));
  console.log(`Generated ${skills.length} skills`);
  console.log(`Generated ${tags.length} unique tags`);
  console.log(`Output directory: ${OUTPUT_DIR}`);
  console.log('Files:');
  console.log('  - skills.json (list)');
  console.log(`  - skills/*.json (${Object.keys(skillDetails).length} detail files)`);
  console.log('  - repos.json');
  console.log('  - tags.json');
}

main().catch(console.error);
