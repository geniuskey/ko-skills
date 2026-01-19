'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getSkillById, addBookmark, removeBookmark, likeSkill } from '@/lib/api';
import NoteEditor from '@/components/NoteEditor';
import MarkdownViewer from '@/components/MarkdownViewer';
import type { SkillDetailResponse } from '@ko-skills/shared';

function SkillDetailContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get('id');

  const [skill, setSkill] = useState<SkillDetailResponse['data'] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [bookmarkLoading, setBookmarkLoading] = useState(false);
  const [likeLoading, setLikeLoading] = useState(false);

  const fetchSkill = useCallback(async () => {
    if (!id) {
      setError('Skill ID is required');
      setLoading(false);
      return;
    }
    try {
      const result = await getSkillById(id);
      setSkill(result.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load skill');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchSkill();
  }, [fetchSkill]);

  const handleBookmark = async () => {
    if (!skill) return;
    setBookmarkLoading(true);
    try {
      if (skill.isBookmarked) {
        await removeBookmark(skill.id);
      } else {
        await addBookmark(skill.id);
      }
      await fetchSkill();
    } catch (err) {
      console.error('Bookmark error:', err);
    } finally {
      setBookmarkLoading(false);
    }
  };

  const handleLike = async () => {
    if (!skill) return;
    setLikeLoading(true);
    try {
      const result = await likeSkill(skill.id);
      setSkill({ ...skill, stars: result.stars });
    } catch (err) {
      console.error('Like error:', err);
    } finally {
      setLikeLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3" />
        <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded" />
      </div>
    );
  }

  if (error || !skill) {
    return (
      <div className="text-center py-8">
        <p className="text-red-500">{error || 'Skill not found'}</p>
        <button
          onClick={() => router.back()}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          돌아가기
        </button>
      </div>
    );
  }

  // 한국어 우선 표시
  const title = skill.title_ko || skill.title;
  const description = skill.description_ko || skill.description;
  const content = skill.content_ko;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back button */}
      <Link
        href="/"
        className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
      >
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        목록으로
      </Link>

      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
              {skill.author && <span>작성자: {skill.author}</span>}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Like button */}
            <button
              onClick={handleLike}
              disabled={likeLoading}
              className="flex items-center gap-1 px-3 py-2 rounded-full bg-red-50 text-red-500 dark:bg-red-900/30 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/50 disabled:opacity-50 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">{skill.stars}</span>
            </button>
            {/* Bookmark button */}
            <button
              onClick={handleBookmark}
              disabled={bookmarkLoading}
              className={`p-2 rounded-full ${
                skill.isBookmarked
                  ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300'
                  : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
              } hover:opacity-80 disabled:opacity-50`}
            >
              <svg
                className="w-6 h-6"
                fill={skill.isBookmarked ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Description */}
        {description && (
          <p className="mt-4 text-gray-700 dark:text-gray-300">{description}</p>
        )}

        {/* Tags */}
        {skill.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {skill.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

      </div>

      {/* Korean Content */}
      {content && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">상세 내용</h2>
          <MarkdownViewer content={content} />
        </div>
      )}

      {/* Notes section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <NoteEditor skillId={skill.id} notes={skill.notes} onUpdate={fetchSkill} />
      </div>
    </div>
  );
}

export default function SkillDetailPage() {
  return (
    <Suspense fallback={
      <div className="animate-pulse space-y-4">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3" />
        <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded" />
      </div>
    }>
      <SkillDetailContent />
    </Suspense>
  );
}
