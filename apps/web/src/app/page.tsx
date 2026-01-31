import { Suspense } from 'react';
import HomeClient from '@/components/HomeClient';

// SEO: H1과 주요 콘텐츠를 서버 사이드에서 렌더링
export default function Home() {
  return (
    <div className="space-y-4">
      {/* Hero Section - Server Rendered for SEO */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-800 dark:to-indigo-800 rounded-xl p-4 text-white">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-lg md:text-xl font-bold flex items-center gap-2">
            한국어 에이전트 스킬
            <span className="text-xs font-normal px-2 py-0.5 bg-white/20 rounded-full">120개</span>
          </h1>
          <p className="text-white/70 text-sm hidden md:block">
            Claude, ChatGPT, Gemini를 위한 고품질 AI 스킬
          </p>
        </div>
        {/* SEO: 검색엔진을 위한 숨겨진 설명 텍스트 */}
        <p className="sr-only">
          한국어 에이전트 스킬 라이브러리입니다. Claude Code, ChatGPT, Gemini, Cursor 등
          AI 에이전트를 위한 120개 이상의 고품질 스킬을 무료로 제공합니다.
          프론트엔드 디자인, MCP 서버 개발, 코드 리뷰, PDF/Excel/PowerPoint 문서 처리,
          Git 워크플로우 등 다양한 AI 스킬을 검색하고 활용하세요.
        </p>
      </section>

      {/* Client-side interactive content */}
      <Suspense
        fallback={
          <div className="space-y-4">
            <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
            <div className="h-16 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="bg-gray-200 dark:bg-gray-700 rounded-lg h-32 animate-pulse"
                />
              ))}
            </div>
          </div>
        }
      >
        <HomeClient />
      </Suspense>
    </div>
  );
}
