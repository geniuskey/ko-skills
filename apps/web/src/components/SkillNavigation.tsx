'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import type { Skill } from '@ko-skills/shared';
import { getAdjacentSkills } from '@/lib/api';

interface SkillNavigationProps {
  skillId: number | string;
}

export default function SkillNavigation({ skillId }: SkillNavigationProps) {
  const [prev, setPrev] = useState<Skill | null>(null);
  const [next, setNext] = useState<Skill | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdjacentSkills(skillId, 'stars')
      .then(({ prev, next }) => {
        setPrev(prev);
        setNext(next);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [skillId]);

  if (loading) {
    return (
      <div className="flex justify-between gap-4">
        <div className="flex-1 h-16 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
        <div className="flex-1 h-16 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
      </div>
    );
  }

  if (!prev && !next) {
    return null;
  }

  return (
    <div className="flex justify-between gap-4">
      {/* Previous skill */}
      {prev ? (
        <Link
          href={`/skill?id=${prev.id}`}
          className="flex-1 flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group"
        >
          <svg
            className="w-5 h-5 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <div className="min-w-0">
            <span className="text-xs text-gray-500 dark:text-gray-400">이전 스킬</span>
            <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
              {prev.title_ko || prev.title}
            </p>
          </div>
        </Link>
      ) : (
        <div className="flex-1" />
      )}

      {/* Next skill */}
      {next ? (
        <Link
          href={`/skill?id=${next.id}`}
          className="flex-1 flex items-center justify-end gap-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group text-right"
        >
          <div className="min-w-0">
            <span className="text-xs text-gray-500 dark:text-gray-400">다음 스킬</span>
            <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
              {next.title_ko || next.title}
            </p>
          </div>
          <svg
            className="w-5 h-5 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
      ) : (
        <div className="flex-1" />
      )}
    </div>
  );
}
