'use client';

import { useState, useEffect } from 'react';
import type { Skill, SkillListResponse } from '@ko-skills/shared';
import SkillCard from './SkillCard';
import { getSkills, searchSkills, type SkillsParams } from '@/lib/api';

interface SkillListProps {
  initialData?: SkillListResponse;
  searchQuery?: string;
  repoFilter?: string | null;
  tagFilters?: string[];
}

type SortOption = 'stars' | 'recent';

export default function SkillList({ initialData, searchQuery, repoFilter, tagFilters = [] }: SkillListProps) {
  const [skills, setSkills] = useState<Skill[]>(initialData?.data || []);
  const [pagination, setPagination] = useState(initialData?.pagination);
  const [sort, setSort] = useState<SortOption>('stars');
  const [loading, setLoading] = useState(!initialData);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSkills = async () => {
      setLoading(true);
      setError(null);
      try {
        const params: SkillsParams = { sort, lang: 'ko' };
        if (repoFilter) {
          params.repo = repoFilter;
        }
        if (tagFilters.length > 0) {
          params.tags = tagFilters;
        }
        const result = searchQuery
          ? await searchSkills(searchQuery)
          : await getSkills(params);
        setSkills(result.data);
        setPagination(result.pagination);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load skills');
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, [sort, searchQuery, repoFilter, tagFilters]);

  const handlePageChange = async (page: number) => {
    setLoading(true);
    try {
      const params: SkillsParams = { sort, lang: 'ko', page };
      if (repoFilter) {
        params.repo = repoFilter;
      }
      if (tagFilters.length > 0) {
        params.tags = tagFilters;
      }
      const result = searchQuery
        ? await searchSkills(searchQuery, page)
        : await getSkills(params);
      setSkills(result.data);
      setPagination(result.pagination);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load skills');
    } finally {
      setLoading(false);
    }
  };

  if (error) {
    return (
      <div className="text-center py-8 text-red-500">
        <p>{error}</p>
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
    <div>
      {/* Sort controls */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {pagination?.total || 0}개의 스킬
        </p>
        <div className="flex gap-2">
          {(['stars', 'recent'] as SortOption[]).map((option) => (
            <button
              key={option}
              onClick={() => setSort(option)}
              className={`px-3 py-1 text-sm rounded ${
                sort === option
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {option === 'stars' ? '인기순' : '최신순'}
            </button>
          ))}
        </div>
      </div>

      {/* Skills grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="bg-gray-200 dark:bg-gray-700 rounded-lg h-32 animate-pulse"
            />
          ))}
        </div>
      ) : skills.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          {searchQuery
            ? '검색 결과가 없습니다.'
            : tagFilters.length > 0
            ? '선택한 태그와 일치하는 스킬이 없습니다.'
            : '스킬이 없습니다.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          <button
            onClick={() => handlePageChange(pagination.page - 1)}
            disabled={pagination.page <= 1}
            className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 disabled:opacity-50"
          >
            이전
          </button>
          <span className="px-3 py-1 text-gray-600 dark:text-gray-400">
            {pagination.page} / {pagination.totalPages}
          </span>
          <button
            onClick={() => handlePageChange(pagination.page + 1)}
            disabled={pagination.page >= pagination.totalPages}
            className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 disabled:opacity-50"
          >
            다음
          </button>
        </div>
      )}
    </div>
  );
}
