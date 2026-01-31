'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import SkillList from '@/components/SkillList';
import RepoBadges from '@/components/RepoBadges';
import TagFilter from '@/components/TagFilter';
import MobileSearch from '@/components/MobileSearch';

function HomeClientContent() {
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
      {/* Mobile search */}
      <div className="md:hidden">
        <MobileSearch />
      </div>

      {/* Repository badges */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
        <RepoBadges selectedRepo={selectedRepo} onRepoSelect={setSelectedRepo} />
      </div>

      {/* Tag filter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
        <TagFilter selectedTags={selectedTags} onTagsChange={setSelectedTags} />
      </div>

      {/* Skills list */}
      <SkillList searchQuery={searchQuery} repoFilter={selectedRepo} tagFilters={selectedTags} />
    </div>
  );
}

export default function HomeClient() {
  return (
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
      <HomeClientContent />
    </Suspense>
  );
}
