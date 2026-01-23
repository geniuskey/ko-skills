'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import SearchBar from '@/components/SearchBar';
import SkillList from '@/components/SkillList';
import RepoBadges from '@/components/RepoBadges';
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
    <div className="space-y-4">
      {/* Compact Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-800 dark:to-indigo-800 rounded-xl p-4 md:p-6 text-white">
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-xl md:text-2xl font-bold flex items-center gap-2">
              에이전트 스킬 라이브러리
              <span className="text-xs font-normal px-2 py-0.5 bg-white/20 rounded-full">76개</span>
            </h1>
            <p className="text-white/70 text-sm mt-1 hidden md:block">
              AI 에이전트를 위한 고품질 한국어 스킬
            </p>
          </div>
          <div className="w-full md:w-auto md:min-w-[320px]">
            <SearchBar initialQuery={searchQuery} />
          </div>
        </div>
        <div className="mt-3">
          <RepoBadges selectedRepo={selectedRepo} onRepoSelect={setSelectedRepo} />
        </div>
      </div>

      {/* Tag filter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
        <TagFilter selectedTags={selectedTags} onTagsChange={setSelectedTags} />
      </div>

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
