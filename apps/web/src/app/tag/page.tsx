'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import SkillCard from '@/components/SkillCard';
import { getSkills, getTags } from '@/lib/api';
import type { Skill } from '@ko-skills/shared';

interface TagInfo {
  name: string;
  count: number;
}

function TagPageContent() {
  const searchParams = useSearchParams();
  const tagName = searchParams.get('name');

  const [skills, setSkills] = useState<Skill[]>([]);
  const [allTags, setAllTags] = useState<TagInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!tagName) {
        // No tag specified, show all tags
        try {
          const tagsResult = await getTags();
          setAllTags(tagsResult.data);
        } catch (err) {
          setError('태그를 불러오는데 실패했습니다');
        }
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const [skillsResult, tagsResult] = await Promise.all([
          getSkills({ tags: [tagName], sort: 'stars' }),
          getTags(),
        ]);
        setSkills(skillsResult.data);
        setAllTags(tagsResult.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : '스킬을 불러오는데 실패했습니다');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [tagName]);

  // All tags view
  if (!tagName) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            aria-label="홈으로 돌아가기"
            className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            모든 태그
          </h1>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="h-12 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {allTags.map((tag) => (
              <Link
                key={tag.name}
                href={`/tag?name=${encodeURIComponent(tag.name)}`}
                className="flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md hover:bg-blue-50 dark:hover:bg-gray-700 transition-all"
              >
                <span className="font-medium text-gray-900 dark:text-white truncate">
                  {tag.name}
                </span>
                <span className="ml-2 text-sm text-gray-500 dark:text-gray-400 flex-shrink-0">
                  {tag.count}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Tag detail view
  const relatedTags = allTags
    .filter((t) => t.name !== tagName)
    .slice(0, 10);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-48 animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-32 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-500">{error}</p>
        <Link
          href="/tag"
          className="mt-4 inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          모든 태그 보기
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          href="/tag"
          aria-label="모든 태그로 돌아가기"
          className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <div className="flex items-center gap-3">
          <span className="px-3 py-1.5 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-lg font-medium">
            #{tagName}
          </span>
          <span className="text-gray-500 dark:text-gray-400">
            {skills.length}개의 스킬
          </span>
        </div>
      </div>

      {/* Skills grid */}
      {skills.length === 0 ? (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          이 태그에 해당하는 스킬이 없습니다.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      )}

      {/* Related tags */}
      {relatedTags.length > 0 && (
        <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            다른 태그
          </h2>
          <div className="flex flex-wrap gap-2">
            {relatedTags.map((tag) => (
              <Link
                key={tag.name}
                href={`/tag?name=${encodeURIComponent(tag.name)}`}
                className="px-3 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-blue-100 hover:text-blue-700 dark:hover:bg-blue-900/50 dark:hover:text-blue-300 transition-colors text-sm"
              >
                {tag.name}
                <span className="ml-1 text-gray-400 dark:text-gray-500">{tag.count}</span>
              </Link>
            ))}
            <Link
              href="/tag"
              className="px-3 py-1.5 text-blue-600 dark:text-blue-400 hover:underline text-sm"
            >
              모든 태그 보기 →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TagPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-48 animate-pulse" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
            ))}
          </div>
        </div>
      }
    >
      <TagPageContent />
    </Suspense>
  );
}
