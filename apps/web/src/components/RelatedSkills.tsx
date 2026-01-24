'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import type { Skill } from '@ko-skills/shared';
import { getRelatedSkills } from '@/lib/api';

interface RelatedSkillsProps {
  skillId: number | string;
  tags: string[];
}

export default function RelatedSkills({ skillId, tags }: RelatedSkillsProps) {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (tags.length === 0) {
      setLoading(false);
      return;
    }

    getRelatedSkills(skillId, tags, 4)
      .then(setSkills)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [skillId, tags]);

  if (loading) {
    return (
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900 dark:text-white">관련 스킬</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-20 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  if (skills.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-gray-900 dark:text-white">관련 스킬</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {skills.map((skill) => {
          const title = skill.title_ko || skill.title;
          const description = skill.description_ko || skill.description;
          const skillTags = (skill as Skill & { tags?: string[] }).tags || [];
          const matchingTags = tags.filter(t => skillTags.includes(t));

          return (
            <Link
              key={skill.id}
              href={`/skill?id=${skill.id}`}
              className="block p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <h4 className="font-medium text-gray-900 dark:text-white text-sm line-clamp-1">
                {title}
              </h4>
              {description && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                  {description}
                </p>
              )}
              {matchingTags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {matchingTags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-1.5 py-0.5 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
