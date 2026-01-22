'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getSkills } from '@/lib/api';
import type { Skill } from '@ko-skills/shared';

interface TrendingSectionProps {
  title: string;
  sort: 'stars' | 'recent';
  badge: 'HOT' | 'NEW';
  badgeColor: 'red' | 'green';
}

function formatStars(stars: number): string {
  if (stars >= 1000) {
    const k = stars / 1000;
    return k >= 10 ? `${Math.round(k)}k` : `${k.toFixed(1)}k`;
  }
  return String(stars);
}

export default function TrendingSection({ title, sort, badge, badgeColor }: TrendingSectionProps) {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const result = await getSkills({ limit: 6, sort });
        setSkills(result.data);
      } catch (error) {
        console.error('Failed to fetch trending skills:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSkills();
  }, [sort]);

  if (loading) {
    return (
      <div className="space-y-3">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">{title}</h2>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-64 h-28 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  if (skills.length === 0) {
    return null;
  }

  const badgeClasses = badgeColor === 'red'
    ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
    : 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400';

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-bold text-gray-900 dark:text-white">{title}</h2>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {skills.map((skill) => {
          const displayTitle = skill.title_ko || skill.title;
          const displayDesc = skill.description_ko || skill.description;

          return (
            <Link
              key={skill.id}
              href={`/skill?id=${skill.id}`}
              className="flex-shrink-0 w-64 p-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition-shadow border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-medium text-gray-900 dark:text-white text-sm line-clamp-1">
                  {displayTitle}
                </h3>
                <span className={`flex-shrink-0 px-1.5 py-0.5 text-xs font-bold rounded ${badgeClasses}`}>
                  {badge}
                </span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
                {displayDesc || '설명 없음'}
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <svg className="w-3 h-3 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  {formatStars(skill.stars)}
                </span>
                {skill.author && (
                  <span className="truncate">by {skill.author}</span>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
