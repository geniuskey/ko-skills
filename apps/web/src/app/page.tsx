import { Suspense } from 'react';
import SearchBar from '@/components/SearchBar';
import SkillList from '@/components/SkillList';

interface HomeProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const searchQuery = params.q;

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          한국어 스킬 라이브러리
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          고품질 한국어 스킬을 검색하고 북마크하세요
        </p>
        <div className="flex justify-center">
          <SearchBar initialQuery={searchQuery} />
        </div>
      </div>

      <Suspense
        fallback={
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-gray-200 dark:bg-gray-700 rounded-lg h-32 animate-pulse"
              />
            ))}
          </div>
        }
      >
        <SkillList searchQuery={searchQuery} />
      </Suspense>
    </div>
  );
}
