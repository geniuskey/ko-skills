import Link from 'next/link';
import type { Skill } from '@ko-skills/shared';

interface SkillCardProps {
  skill: Skill;
}

export default function SkillCard({ skill }: SkillCardProps) {
  // 한국어 우선 표시
  const title = skill.title_ko || skill.title;
  const description = skill.description_ko || skill.description;

  return (
    <Link href={`/skill?id=${skill.id}`} className="block">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
          <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-1">
            {title}
          </h3>
          {skill.stars > 0 && (
            <div className="flex items-center gap-1 text-red-500 text-sm">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
              <span>{skill.stars}</span>
            </div>
          )}
        </div>
        {description && (
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
            {description}
          </p>
        )}
        {skill.author && (
          <div className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            {skill.author}
          </div>
        )}
      </div>
    </Link>
  );
}
