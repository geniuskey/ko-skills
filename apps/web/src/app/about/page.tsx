import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '소개 - 한국어 에이전트 스킬',
  description:
    'Claude Code, ChatGPT, Gemini, Cursor 등 AI 에이전트를 위한 한국어 스킬 라이브러리입니다. 120개 이상의 고품질 스킬을 무료로 제공합니다.',
  openGraph: {
    title: '소개 - 한국어 에이전트 스킬',
    description:
      'Claude Code, ChatGPT, Gemini, Cursor 등 AI 에이전트를 위한 한국어 스킬 라이브러리입니다.',
    url: 'https://ko-skills.pages.dev/about',
  },
};

const agents = [
  { name: 'Claude Code', description: 'Anthropic의 CLI 코딩 에이전트' },
  { name: 'ChatGPT', description: 'OpenAI의 대화형 AI' },
  { name: 'Gemini', description: 'Google의 멀티모달 AI' },
  { name: 'Cursor', description: 'AI 기반 코드 에디터' },
  { name: 'Windsurf', description: 'AI 페어 프로그래밍 IDE' },
];

const features = [
  {
    title: '한국어 번역',
    description: '모든 스킬이 한국어로 번역되어 있어 쉽게 이해하고 활용할 수 있습니다.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
      </svg>
    ),
  },
  {
    title: '원클릭 설치',
    description: 'npx skills add 명령어로 스킬을 바로 설치할 수 있습니다.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    ),
  },
  {
    title: '북마크',
    description: '자주 사용하는 스킬을 북마크하여 빠르게 접근할 수 있습니다.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
      </svg>
    ),
  },
  {
    title: '오픈소스',
    description: 'GitHub에서 스킬을 직접 확인하고 기여할 수 있습니다.',
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      {/* Hero */}
      <section className="text-center space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
          한국어 에이전트 스킬
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          AI 에이전트의 능력을 확장하는 고품질 스킬을 한국어로 제공합니다.
          Claude Code, ChatGPT, Gemini 등 다양한 AI와 함께 사용하세요.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 transition-colors"
          >
            스킬 둘러보기
          </Link>
          <a
            href="https://github.com/geniuskey/ko-skills"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2 transition-colors"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* What is a Skill */}
      <section className="bg-white dark:bg-gray-800 rounded-xl p-6 md:p-8 shadow">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          스킬이란?
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          스킬은 AI 에이전트에게 특정 작업을 수행하는 방법을 알려주는 <strong>프롬프트 또는 지침</strong>입니다.
          스킬을 사용하면 AI가 코드 리뷰, 문서 작성, Git 워크플로우 등 전문적인 작업을 더 잘 수행할 수 있습니다.
        </p>
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 font-mono text-sm">
          <span className="text-gray-500"># 스킬 설치 예시</span>
          <br />
          <span className="text-green-600 dark:text-green-400">npx</span>{' '}
          <span className="text-blue-600 dark:text-blue-400">skills add</span>{' '}
          <span className="text-yellow-600 dark:text-yellow-400">anthropics/skills/code-review</span>
        </div>
      </section>

      {/* Features */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          주요 기능
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-lg">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Supported Agents */}
      <section className="bg-white dark:bg-gray-800 rounded-xl p-6 md:p-8 shadow">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          지원하는 AI 에이전트
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {agents.map((agent) => (
            <div
              key={agent.name}
              className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg"
            >
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {agent.name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {agent.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How to Use */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          사용 방법
        </h2>
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
              1
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                스킬 찾기
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                태그, 저장소, 검색을 통해 원하는 스킬을 찾으세요.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
              2
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                스킬 설치
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                스킬 상세 페이지의 설치 명령어를 복사하여 터미널에서 실행하세요.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
              3
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                AI와 함께 사용
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                설치된 스킬은 AI 에이전트가 자동으로 인식하여 활용합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contribute */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-800 dark:to-indigo-800 rounded-xl p-6 md:p-8 text-white">
        <h2 className="text-2xl font-bold mb-4">기여하기</h2>
        <p className="mb-6 text-white/90">
          새로운 스킬을 추가하거나 번역을 개선하고 싶으신가요?
          GitHub에서 Pull Request를 보내주세요.
        </p>
        <a
          href="https://github.com/geniuskey/ko-skills"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-600 transition-colors font-medium"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
          GitHub에서 기여하기
        </a>
      </section>
    </div>
  );
}
