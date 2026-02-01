'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import SkillCard from '@/components/SkillCard';
import { getSkills, getRepos } from '@/lib/api';
import type { Skill } from '@ko-skills/shared';

interface RepoInfo {
  repo_url: string;
  repo_name: string;
  skill_count: number;
  total_stars: number;
}

function formatStars(count: number): string {
  if (count >= 1000) {
    const k = count / 1000;
    return k >= 10 ? `${Math.floor(k)}k` : `${k.toFixed(1).replace(/\.0$/, '')}k`;
  }
  return count.toString();
}

function RepoPageContent() {
  const searchParams = useSearchParams();
  const repoName = searchParams.get('name');

  const [skills, setSkills] = useState<Skill[]>([]);
  const [allRepos, setAllRepos] = useState<RepoInfo[]>([]);
  const [currentRepo, setCurrentRepo] = useState<RepoInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const reposResult = await getRepos();
        setAllRepos(reposResult.data);

        if (!repoName) {
          // No repo specified, show all repos
          setLoading(false);
          return;
        }

        // Find the current repo info
        const repo = reposResult.data.find(r => r.repo_name === repoName);
        setCurrentRepo(repo || null);

        // Fetch skills for this repo
        const skillsResult = await getSkills({ repo: repoName, sort: 'stars' });
        setSkills(skillsResult.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : '데이터를 불러오는데 실패했습니다');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [repoName]);

  // All repos view
  if (!repoName) {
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
            모든 저장소
          </h1>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-12 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {allRepos.map((repo) => {
              const [owner, name] = repo.repo_name.split('/');
              return (
                <Link
                  key={repo.repo_url}
                  href={`/repo?name=${encodeURIComponent(repo.repo_name)}`}
                  className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow hover:bg-blue-50 dark:hover:bg-gray-700 transition-all"
                >
                  <Image
                    src={`https://github.com/${owner}.png`}
                    alt={owner}
                    width={20}
                    height={20}
                    className="w-5 h-5 rounded-full flex-shrink-0"
                    unoptimized
                  />
                  <div className="flex-1 min-w-0 flex items-center gap-1.5">
                    <span className="font-medium text-gray-900 dark:text-white truncate">
                      {name}
                    </span>
                    <span className="text-xs text-gray-400 dark:text-gray-500 truncate">
                      {owner}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs flex-shrink-0">
                    <span className="text-gray-500 dark:text-gray-400">
                      {repo.skill_count}
                    </span>
                    <span className="flex items-center gap-0.5 text-yellow-600 dark:text-yellow-400">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {formatStars(repo.total_stars)}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Repo detail view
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
          href="/repo"
          className="mt-4 inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          모든 저장소 보기
        </Link>
      </div>
    );
  }

  const [owner, name] = repoName.split('/');
  const otherRepos = allRepos.filter((r) => r.repo_name !== repoName).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          href="/repo"
          aria-label="모든 저장소로 돌아가기"
          className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Image
              src={`https://github.com/${owner}.png`}
              alt={owner}
              width={24}
              height={24}
              className="w-6 h-6 rounded-full"
              unoptimized
            />
            <span className="text-lg font-semibold text-gray-900 dark:text-white">
              {name}
            </span>
            <span className="text-gray-500 dark:text-gray-400">
              by {owner}
            </span>
          </div>
          {currentRepo && (
            <div className="flex items-center gap-3 text-sm">
              <span className="text-gray-500 dark:text-gray-400">
                {currentRepo.skill_count}개의 스킬
              </span>
              <span className="flex items-center gap-1 text-yellow-600 dark:text-yellow-400">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {formatStars(currentRepo.total_stars)}
              </span>
            </div>
          )}
          <a
            href={currentRepo?.repo_url || `https://github.com/${repoName}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>

      {/* Skills grid */}
      {skills.length === 0 ? (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          이 저장소에 해당하는 스킬이 없습니다.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      )}

      {/* Other repos */}
      {otherRepos.length > 0 && (
        <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            다른 저장소
          </h2>
          <div className="flex flex-wrap gap-2">
            {otherRepos.map((repo) => {
              const [repoOwner, repoShortName] = repo.repo_name.split('/');
              return (
                <Link
                  key={repo.repo_name}
                  href={`/repo?name=${encodeURIComponent(repo.repo_name)}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-blue-100 hover:text-blue-700 dark:hover:bg-blue-900/50 dark:hover:text-blue-300 transition-colors text-sm"
                >
                  <Image
                    src={`https://github.com/${repoOwner}.png`}
                    alt={repoOwner}
                    width={16}
                    height={16}
                    className="w-4 h-4 rounded-full"
                    unoptimized
                  />
                  {repoShortName}
                  <span className="text-gray-400 dark:text-gray-500">{repo.skill_count}</span>
                </Link>
              );
            })}
            <Link
              href="/repo"
              className="px-3 py-1.5 text-blue-600 dark:text-blue-400 hover:underline text-sm"
            >
              모든 저장소 보기 &rarr;
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function RepoPage() {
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
      <RepoPageContent />
    </Suspense>
  );
}
