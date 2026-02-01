'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { getBookmarks, removeBookmark, type LocalBookmark } from '@/lib/bookmarks';
import { getSkillById } from '@/lib/api';
import type { Skill } from '@ko-skills/shared';

// Note: Metadata must be in a separate file for client components
// See bookmarks/metadata.ts

interface BookmarkWithSkill extends LocalBookmark {
  skill?: Skill;
}

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<BookmarkWithSkill[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBookmarksWithSkills = useCallback(async () => {
    const localBookmarks = getBookmarks();

    if (localBookmarks.length === 0) {
      setBookmarks([]);
      setLoading(false);
      return;
    }

    // Fetch skill details for each bookmark
    const bookmarksWithSkills: BookmarkWithSkill[] = await Promise.all(
      localBookmarks.map(async (bookmark) => {
        try {
          const result = await getSkillById(bookmark.skill_id);
          return { ...bookmark, skill: result.data };
        } catch {
          // Skill might have been deleted
          return bookmark;
        }
      })
    );

    // Filter out bookmarks where skill couldn't be loaded
    setBookmarks(bookmarksWithSkills.filter(b => b.skill));
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchBookmarksWithSkills();

    // Listen for bookmark changes from other components
    const handleChange = () => fetchBookmarksWithSkills();
    window.addEventListener('bookmarks-changed', handleChange);
    return () => window.removeEventListener('bookmarks-changed', handleChange);
  }, [fetchBookmarksWithSkills]);

  const handleRemove = (skillId: number) => {
    removeBookmark(skillId);
    setBookmarks((prev) => prev.filter((b) => b.skill_id !== skillId));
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
            className="mt-4 inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            스킬 둘러보기
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookmarks.map(({ skill_id, created_at, skill }) => (
            skill && (
              <div
                key={skill_id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 flex items-start justify-between"
              >
                <Link href={`/skill?id=${skill.id}`} className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white hover:text-blue-500">
                    {skill.title_ko || skill.title}
                  </h3>
                  {(skill.description_ko || skill.description) && (
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {skill.description_ko || skill.description}
                    </p>
                  )}
                  <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
                    {skill.author && <span>{skill.author}</span>}
                    {skill.stars > 0 && (
                      <span className="flex items-center gap-1 text-red-500">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                        </svg>
                        {skill.stars}
                      </span>
                    )}
                    <span>북마크: {new Date(created_at).toLocaleDateString('ko-KR')}</span>
                  </div>
                </Link>
                <button
                  onClick={() => handleRemove(skill_id)}
                  className="ml-4 p-2 text-gray-400 hover:text-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded"
                  aria-label="북마크 삭제"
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
            )
          ))}
        </div>
      )}
    </div>
  );
}
