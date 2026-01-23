'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import SearchBar from '@/components/SearchBar';
import SkillList from '@/components/SkillList';
import RepoBadges from '@/components/RepoBadges';
import TrendingSection from '@/components/TrendingSection';
import TagFilter from '@/components/TagFilter';

function HomeContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('q') || undefined;
  const tagFromUrl = searchParams.get('tag');
  const [selectedRepo, setSelectedRepo] = useState<string | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Initialize tags from URL parameter
  useEffect(() => {
    if (tagFromUrl) {
      setSelectedTags([tagFromUrl]);
    }
  }, [tagFromUrl]);

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 dark:from-blue-900 dark:via-purple-900 dark:to-indigo-900 rounded-2xl p-8 md:p-12 text-white">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-1/2 -left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        </div>

        <div className="relative text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-sm mb-2">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span>76개의 AI 스킬 보유</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold">
            에이전트 스킬 라이브러리
          </h1>
          <p className="text-white/80 max-w-xl mx-auto">
            Claude, Copilot, Gemini 등 AI 에이전트를 위한 고품질 한국어 스킬을 검색하고 활용하세요
          </p>
          <div className="flex justify-center pt-2">
            <SearchBar initialQuery={searchQuery} />
          </div>
          <RepoBadges selectedRepo={selectedRepo} onRepoSelect={setSelectedRepo} />
        </div>

        {/* Stats */}
        <div className="relative grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/20">
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold">76</div>
            <div className="text-sm text-white/70">스킬</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold">22</div>
            <div className="text-sm text-white/70">레포지토리</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold">70</div>
            <div className="text-sm text-white/70">태그</div>
          </div>
        </div>
      </div>

      {/* Tag filter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
        <TagFilter selectedTags={selectedTags} onTagsChange={setSelectedTags} />
      </div>

      {/* Trending sections - only show when not searching or filtering */}
      {!searchQuery && !selectedRepo && selectedTags.length === 0 && (
        <div className="space-y-6">
          <TrendingSection
            title="인기 스킬"
            sort="stars"
            badge="HOT"
            badgeColor="red"
          />
          <TrendingSection
            title="새로운 스킬"
            sort="recent"
            badge="NEW"
            badgeColor="green"
          />
        </div>
      )}

      <SkillList searchQuery={searchQuery} repoFilter={selectedRepo} tagFilters={selectedTags} />
    </div>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <div className="text-center space-y-4">
            <div className="h-9 bg-gray-200 dark:bg-gray-700 rounded w-64 mx-auto animate-pulse" />
            <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-80 mx-auto animate-pulse" />
          </div>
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
      <HomeContent />
    </Suspense>
  );
}
