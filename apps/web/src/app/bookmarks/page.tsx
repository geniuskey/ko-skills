'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getBookmarks, removeBookmark } from '@/lib/api';
import type { BookmarkListResponse } from '@ko-skills/shared';

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<BookmarkListResponse['data']>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBookmarks = async () => {
    try {
      const result = await getBookmarks();
      setBookmarks(result.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load bookmarks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const handleRemove = async (skillId: string) => {
    try {
      await removeBookmark(skillId);
      setBookmarks((prev) => prev.filter((b) => b.skill_id !== skillId));
    } catch (err) {
      console.error('Failed to remove bookmark:', err);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">북마크</h1>
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-24 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-500">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          다시 시도
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">북마크</h1>

      {bookmarks.length === 0 ? (
        <div className="text-center py-12">
          <svg
            className="w-16 h-16 mx-auto text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
            />
          </svg>
          <p className="mt-4 text-gray-500 dark:text-gray-400">
            아직 북마크한 스킬이 없습니다.
          </p>
          <Link
            href="/"
            className="mt-4 inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            스킬 둘러보기
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookmarks.map(({ skill_id, created_at, skill }) => (
            <div
              key={skill_id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 flex items-start justify-between"
            >
              <Link href={`/skills/${skill.id}`} className="flex-1">
                <h3 className="font-semibold text-gray-900 dark:text-white hover:text-blue-500">
                  {skill.title}
                </h3>
                {skill.description && (
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                    {skill.description}
                  </p>
                )}
                <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
                  {skill.author && <span>{skill.author}</span>}
                  <span className="flex items-center gap-1">
                    <svg className="w-3 h-3 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    {skill.stars}
                  </span>
                  <span>북마크: {new Date(created_at).toLocaleDateString('ko-KR')}</span>
                </div>
              </Link>
              <button
                onClick={() => handleRemove(skill_id)}
                className="ml-4 p-2 text-gray-400 hover:text-red-500"
                title="북마크 삭제"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
