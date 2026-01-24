import type { Metadata } from 'next';

const siteUrl = 'https://ko-skills.pages.dev';

export const metadata: Metadata = {
  title: {
    default: '스킬 상세',
    template: '%s | Ko-Skills',
  },
  description: 'AI 에이전트 스킬 상세 정보. Claude, ChatGPT, Gemini 등에서 사용할 수 있는 고품질 한국어 스킬입니다.',
  openGraph: {
    type: 'article',
    siteName: 'Ko-Skills',
  },
  alternates: {
    canonical: `${siteUrl}/skill`,
  },
};

export default function SkillLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
