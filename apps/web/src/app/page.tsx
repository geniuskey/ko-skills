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
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          에이전트 스킬 라이브러리
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          AI 에이전트 스킬을 검색하고 북마크하세요 (한국어 버전)
        </p>
        <div className="flex justify-center">
          <SearchBar initialQuery={searchQuery} />
        </div>
        <RepoBadges selectedRepo={selectedRepo} onRepoSelect={setSelectedRepo} />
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
