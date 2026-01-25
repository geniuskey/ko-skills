#!/usr/bin/env node

/**
 * Update Korean skill files with Korean names in frontmatter
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SKILLS_KO_DIR = path.join(__dirname, '..', 'data', 'skills-ko');

// Mapping of skill slugs to Korean names
const koreanNames = {
  // agno-agi/agno
  'agno-code-review': '코드 리뷰',
  'agno-git-workflow': 'Git 워크플로우',

  // anthropics/claude-code
  'frontend-design': '프론트엔드 디자인',
  'gemini-skill-creator': '스킬 생성기',

  // anthropics/claude-cookbooks
  'anthropic-cookbook-audit': '쿡북 감사',

  // anthropics/skills
  'algorithmic-art': '알고리즘 아트',
  'brand-guidelines': '브랜드 가이드라인',
  'canvas-design': '캔버스 디자인',
  'doc-coauthoring': '문서 공동 작성',
  'docx': 'Word 문서 처리',
  'internal-comms': '내부 커뮤니케이션',
  'mcp-builder': 'MCP 빌더',
  'pdf': 'PDF 문서 처리',
  'pptx': 'PowerPoint 처리',
  'skill-creator': '스킬 생성기',
  'slack-gif-creator': 'Slack GIF 생성기',
  'theme-factory': '테마 팩토리',
  'web-artifacts-builder': '웹 아티팩트 빌더',
  'webapp-testing': '웹앱 테스팅',
  'xlsx': 'Excel 문서 처리',

  // browser-use/browser-use
  'browser-use': '브라우저 자동화',

  // cockroachdb/cockroach
  'cockroachdb-backport-assistant': '백포트 어시스턴트',
  'cockroachdb-commit-helper': '커밋 헬퍼',

  // electron/electron
  'electron-chromium-upgrade': 'Chromium 업그레이드',

  // f/awesome-chatgpt-prompts
  'prompt-lookup': '프롬프트 검색',
  'skill-lookup': '스킬 검색',

  // getsentry/sentry
  'sentry-migration': 'Sentry 마이그레이션',

  // github/awesome-copilot
  'appinsights-instrumentation': 'App Insights 계측',
  'azure-resource-visualizer': 'Azure 리소스 시각화',
  'azure-role-selector': 'Azure 역할 선택기',
  'azure-static-web-apps': 'Azure 정적 웹앱',
  'copilot-webapp-testing': '웹앱 테스팅',
  'github-issues': 'GitHub 이슈 관리',
  'microsoft-code-reference': 'Microsoft 코드 레퍼런스',
  'microsoft-docs': 'Microsoft 문서',
  'nuget-manager': 'NuGet 패키지 관리',
  'snowflake-semanticview': 'Snowflake 시맨틱 뷰',
  'vscode-ext-commands': 'VSCode 확장 명령어',
  'vscode-ext-localization': 'VSCode 확장 다국어',
  'web-design-reviewer': '웹 디자인 리뷰어',

  // google-gemini/gemini-cli
  'gemini-code-reviewer': '코드 리뷰어',

  // langgenius/dify
  'dify-component-refactoring': '컴포넌트 리팩토링',
  'dify-frontend-code-review': '프론트엔드 코드 리뷰',
  'dify-frontend-testing': '프론트엔드 테스팅',
  'dify-orpc-contract-first': 'oRPC 컨트랙트 우선',

  // leonardomso/33-js-concepts
  'js-concept-workflow': 'JS 개념 워크플로우',
  'js-fact-check': 'JS 팩트 체크',
  'js-resource-curator': 'JS 리소스 큐레이터',
  'js-seo-review': 'JS SEO 리뷰',
  'js-test-writer': 'JS 테스트 작성',
  'js-write-concept': 'JS 개념 작성',

  // metabase/metabase
  'metabase-analytics-events': '분석 이벤트',
  'metabase-clojure-review': 'Clojure 코드 리뷰',
  'metabase-clojure-write': 'Clojure 코드 작성',
  'metabase-docs-review': '문서 리뷰',
  'metabase-docs-write': '문서 작성',
  'metabase-malli-schemas': 'Malli 스키마',
  'metabase-typescript-review': 'TypeScript 코드 리뷰',
  'metabase-typescript-write': 'TypeScript 코드 작성',

  // n8n-io/n8n
  'create-pr': 'PR 생성',

  // nrwl/nx
  'nx-run-generator': '생성기 실행',

  // obra/superpowers
  'superpowers-brainstorming': '브레인스토밍',
  'superpowers-code-review': '코드 리뷰',
  'superpowers-dispatching-parallel-agents': '병렬 에이전트 디스패치',
  'superpowers-executing-plans': '계획 실행',
  'superpowers-finishing-branch': '브랜치 마무리',
  'superpowers-git-worktrees': 'Git Worktree 관리',
  'superpowers-subagent-development': '서브에이전트 개발',
  'superpowers-systematic-debugging': '체계적 디버깅',
  'superpowers-tdd': '테스트 주도 개발 (TDD)',
  'superpowers-verification': '완료 전 검증',
  'superpowers-writing-plans': '계획 작성',

  // oven-sh/bun
  'bun-file-io': 'Bun 파일 I/O',

  // payloadcms/payload
  'payload-translations': 'Payload 번역',

  // remotion-dev/remotion
  'remotion-make-pr': 'PR 생성',
  'remotion-web-renderer-test': '웹 렌더러 테스트',
  'remotion-writing-docs': '문서 작성',

  // ruvnet/claude-flow
  'claude-flow-pair-programming': '페어 프로그래밍',
  'claude-flow-skill-builder': '스킬 빌더',

  // rustfs/rustfs
  'rustfs-coding-guidelines': '코딩 가이드라인',
  'rustfs-rust-daily': '일일 Rust 작업',

  // srbhr/Resume-Matcher
  'resume-matcher-design-principles': '디자인 원칙',
  'resume-matcher-fastapi': 'FastAPI 개발',
  'resume-matcher-navigator': '코드베이스 탐색',
  'resume-matcher-nextjs-performance': 'Next.js 성능',
  'resume-matcher-tailwind-patterns': 'Tailwind 패턴',

  // supabase/agent-skills
  'supabase-postgres-best-practices': 'PostgreSQL 모범 사례',

  // teambit/bit
  'bit-cli': 'Bit CLI',

  // tldraw/tldraw
  'tldraw-write-docs': '문서 작성',
  'tldraw-write-e2e-tests': 'E2E 테스트 작성',
  'tldraw-write-example': '예제 작성',
  'tldraw-write-issue': '이슈 작성',
  'tldraw-write-pr': 'PR 작성',
  'tldraw-write-unit-tests': '단위 테스트 작성',

  // TryGhost/Ghost
  'ghost-database-migration': '데이터베이스 마이그레이션',

  // upstash/context7
  'context7-docs-lookup': '문서 검색',

  // vercel/next.js
  'nextjs-cache-components': 'Next.js 캐시 컴포넌트',
  'nextjs-update-docs': 'Next.js 문서 업데이트',
  'vercel-react-best-practices': 'React 모범 사례',
  'web-design-guidelines': '웹 디자인 가이드라인',
};

function findSkillFiles(baseDir) {
  const results = [];

  function scanDir(dir) {
    if (!fs.existsSync(dir)) return;

    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        scanDir(fullPath);
      } else if (entry.isFile() && entry.name.endsWith('.md')) {
        const slug = path.basename(entry.name, '.md');
        results.push({ slug, filePath: fullPath });
      }
    }
  }

  scanDir(baseDir);
  return results;
}

function updateKoreanName(filePath, slug) {
  const koreanName = koreanNames[slug];
  if (!koreanName) {
    console.log(`  [SKIP] ${slug}: No Korean name mapping`);
    return false;
  }

  const content = fs.readFileSync(filePath, 'utf-8');

  // Check if frontmatter exists
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);
  if (!frontmatterMatch) {
    console.log(`  [SKIP] ${slug}: No frontmatter`);
    return false;
  }

  // Update the name field in frontmatter
  const updatedContent = content.replace(
    /^(---\n[\s\S]*?)name:\s*["']?([^"'\n]+)["']?([\s\S]*?\n---)/,
    `$1name: ${koreanName}$3`
  );

  if (updatedContent === content) {
    console.log(`  [SKIP] ${slug}: Name already updated or not found`);
    return false;
  }

  fs.writeFileSync(filePath, updatedContent, 'utf-8');
  console.log(`  [OK] ${slug} -> ${koreanName}`);
  return true;
}

function main() {
  console.log('Updating Korean skill names...\n');

  const skillFiles = findSkillFiles(SKILLS_KO_DIR);
  console.log(`Found ${skillFiles.length} Korean skill files\n`);

  let updated = 0;
  let skipped = 0;

  for (const { slug, filePath } of skillFiles) {
    if (updateKoreanName(filePath, slug)) {
      updated++;
    } else {
      skipped++;
    }
  }

  console.log('\n' + '─'.repeat(50));
  console.log(`Updated: ${updated}`);
  console.log(`Skipped: ${skipped}`);
}

main();
