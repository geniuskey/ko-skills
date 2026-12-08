'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getSkillById, likeSkill, getNotes } from '@/lib/api';
import { isBookmarked as checkBookmarked, toggleBookmark } from '@/lib/bookmarks';
import { useToast } from '@/contexts/ToastContext';
import NoteEditor from '@/components/NoteEditor';
import MarkdownViewer, { type ViewMode } from '@/components/MarkdownViewer';
import CopyButton from '@/components/CopyButton';
import ShareButtons from '@/components/ShareButtons';
import RelatedSkills from '@/components/RelatedSkills';
import SkillNavigation from '@/components/SkillNavigation';
import InstallGuide from '@/components/InstallGuide';
import type { SkillDetailResponse } from '@ko-skills/shared';

interface Note {
  id: number;
  note: string;
  created_at: string;
  updated_at: string;
}

// Format stars count (e.g., 1234 -> 1.2k, 12345 -> 12.3k)
function formatStars(stars: number): string {
  if (stars >= 1000) {
    const k = stars / 1000;
    return k >= 10 ? `${Math.round(k)}k` : `${k.toFixed(1)}k`;
  }
  return String(stars);
}

function SkillDetailContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const toast = useToast();
  const id = searchParams.get('id');

  const [skill, setSkill] = useState<SkillDetailResponse['data'] | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [likeLoading, setLikeLoading] = useState(false);
  const [contentLang, setContentLang] = useState<'ko' | 'en'>('ko');
  const [viewMode, setViewMode] = useState<ViewMode>('preview');

  const fetchNotes = useCallback(async () => {
    if (!id) return;
    try {
      const result = await getNotes(id);
      setNotes(result.data);
    } catch (err) {
      console.error('Failed to load notes:', err);
    }
  }, [id]);

  const fetchSkill = useCallback(async () => {
    if (!id) {
      setError('Skill ID is required');
      setLoading(false);
      return;
    }
    try {
      const result = await getSkillById(id);
      setSkill(result.data);
      // Check bookmark status from localStorage
      setIsBookmarked(checkBookmarked(id));
      // Load notes from localStorage
      await fetchNotes();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load skill');
    } finally {
      setLoading(false);
    }
  }, [id, fetchNotes]);

  useEffect(() => {
    fetchSkill();
  }, [fetchSkill]);

  // Every skill shares one static HTML file, so give each its own title and
  // description once it has loaded.
  useEffect(() => {
    if (!skill) return;
    document.title = `${skill.title_ko || skill.title} | Ko-Skills`;
    const desc = skill.description_ko || skill.description;
    const meta = document.head.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (meta && desc) meta.content = desc;
  }, [skill]);

  const handleBookmark = () => {
    if (!skill) return;
    const newState = toggleBookmark(skill.id);
    setIsBookmarked(newState);
    toast.success(newState ? '북마크에 추가되었습니다' : '북마크에서 제거되었습니다');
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
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          돌아가기
        </button>
      </div>
    );
  }

  // 한국어 우선 표시
  const title = skill.title_ko || skill.title;
  const description = skill.description_ko || skill.description;

  // JSON-LD structured data for skill
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: title,
    description: description || '',
    applicationCategory: 'AI Agent Skill',
    operatingSystem: 'Cross-platform',
    author: skill.author ? {
      '@type': 'Organization',
      name: skill.author,
    } : undefined,
    aggregateRating: skill.stars > 0 ? {
      '@type': 'AggregateRating',
      ratingValue: Math.min(5, Math.max(1, Math.log10(skill.stars + 1) + 1)),
      ratingCount: skill.stars,
      bestRating: 5,
      worstRating: 1,
    } : undefined,
    url: `https://ko-skills.pages.dev/skill?id=${skill.id}`,
    inLanguage: 'ko-KR',
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Back button */}
      <Link
        href="/"
        className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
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
            {/* Copy button */}
            <CopyButton
              content={
                contentLang === 'ko' && skill.content_ko
                  ? skill.content_ko
                  : skill.content || skill.content_ko || ''
              }
              label="복사"
            />
            {/* Star button */}
            <button
              onClick={handleLike}
              disabled={likeLoading}
              aria-label={`스타 ${formatStars(skill.stars)}개`}
              className="flex items-center gap-1 px-3 py-2 rounded-full bg-yellow-50 text-yellow-500 dark:bg-yellow-900/30 dark:text-yellow-400 hover:bg-yellow-100 dark:hover:bg-yellow-900/50 disabled:opacity-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="font-medium">{formatStars(skill.stars)}</span>
            </button>
            {/* Bookmark button */}
            <button
              onClick={handleBookmark}
              className={`p-2 rounded-full ${
                isBookmarked
                  ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300'
                  : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
              } hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500`}
              aria-label={isBookmarked ? '북마크 해제' : '북마크 추가'}
            >
              <svg
                className="w-6 h-6"
                fill={isBookmarked ? 'currentColor' : 'none'}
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
              <Link
                key={tag}
                href={`/tag?name=${encodeURIComponent(tag)}`}
                className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-blue-900/30 dark:hover:text-blue-400 transition-colors"
              >
                {tag}
              </Link>
            ))}
          </div>
        )}

        {/* GitHub link & Share buttons */}
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex flex-wrap items-center justify-between gap-2">
          {skill.source_url && (
            <a
              href={skill.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </a>
          )}
          <ShareButtons
            title={title}
            description={description || undefined}
            url={`https://ko-skills.pages.dev/skill?id=${skill.id}`}
          />
        </div>

        {/* Install guide */}
        {skill.repo_url && (
          <div className="mt-3">
            <InstallGuide repo={skill.repo_url.replace('https://github.com/', '')} />
          </div>
        )}
      </div>

      {/* Content with Preview/MD and EN/KO toggles */}
      {(skill.content || skill.content_ko) && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">상세 내용</h2>
            <div className="flex items-center gap-2">
              {/* Preview/MD toggle */}
              <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <button
                  onClick={() => setViewMode('preview')}
                  aria-label="미리보기 모드"
                  aria-pressed={viewMode === 'preview'}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    viewMode === 'preview'
                      ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  Preview
                </button>
                <button
                  onClick={() => setViewMode('md')}
                  aria-label="마크다운 모드"
                  aria-pressed={viewMode === 'md'}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    viewMode === 'md'
                      ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  MD
                </button>
              </div>
              {/* KO/EN toggle */}
              {skill.content && skill.content_ko && (
                <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-gray-700 rounded-lg">
                  <button
                    onClick={() => setContentLang('ko')}
                    aria-label="한국어로 보기"
                    aria-pressed={contentLang === 'ko'}
                    className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      contentLang === 'ko'
                        ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    KO
                  </button>
                  <button
                    onClick={() => setContentLang('en')}
                    aria-label="영어로 보기"
                    aria-pressed={contentLang === 'en'}
                    className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      contentLang === 'en'
                        ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    EN
                  </button>
                </div>
              )}
            </div>
          </div>
          <MarkdownViewer
            content={
              contentLang === 'ko' && skill.content_ko
                ? skill.content_ko
                : skill.content || skill.content_ko || ''
            }
            viewMode={viewMode}
          />
        </div>
      )}

      {/* Notes section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <NoteEditor skillId={skill.id} notes={notes} onUpdate={fetchNotes} />
      </div>

      {/* Related skills */}
      {skill.tags.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <RelatedSkills skillId={skill.id} tags={skill.tags} />
        </div>
      )}

      {/* Prev/Next navigation */}
      <SkillNavigation skillId={skill.id} />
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
