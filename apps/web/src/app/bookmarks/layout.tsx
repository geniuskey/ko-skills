import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '북마크',
  description: '저장한 AI 에이전트 스킬 목록입니다. 북마크한 스킬을 한눈에 확인하고 관리하세요.',
  openGraph: {
    title: '북마크 | Ko-Skills',
    description: '저장한 AI 에이전트 스킬 목록',
  },
  robots: {
    index: false, // Personal bookmarks shouldn't be indexed
    follow: true,
  },
};

export default function BookmarksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
