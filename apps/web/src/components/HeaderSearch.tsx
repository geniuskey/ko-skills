'use client';

import { useState, FormEvent, useEffect, useRef, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { searchSkills, getTags } from '@/lib/api';
import type { Skill } from '@ko-skills/shared';

const RECENT_SEARCHES_KEY = 'ko-skills-recent-searches';
const MAX_RECENT_SEARCHES = 5;

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

function getRecentSearches(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(RECENT_SEARCHES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveRecentSearch(query: string) {
  if (typeof window === 'undefined' || !query.trim()) return;
  try {
    const recent = getRecentSearches().filter(q => q !== query);
    recent.unshift(query);
    localStorage.setItem(
      RECENT_SEARCHES_KEY,
      JSON.stringify(recent.slice(0, MAX_RECENT_SEARCHES))
    );
  } catch {
    // Ignore storage errors
  }
}

function clearRecentSearches() {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(RECENT_SEARCHES_KEY);
  } catch {
    // Ignore storage errors
  }
}

interface TagInfo {
  name: string;
  count: number;
}

export default function HeaderSearch() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [suggestions, setSuggestions] = useState<Skill[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [popularTags, setPopularTags] = useState<TagInfo[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const debouncedQuery = useDebounce(query, 300);

  // Load recent searches and popular tags on mount
  useEffect(() => {
    setRecentSearches(getRecentSearches());
    getTags().then(result => {
      setPopularTags(result.data.slice(0, 6));
    }).catch(() => {});
  }, []);

  // Sync with URL changes
  useEffect(() => {
    const urlQuery = searchParams.get('q') || '';
    if (urlQuery !== query) {
      setQuery(urlQuery);
    }
  }, [searchParams]);

  // Fetch suggestions
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (debouncedQuery.trim().length < 2) {
        setSuggestions([]);
        return;
      }

      setIsLoading(true);
      try {
        const result = await searchSkills(debouncedQuery, 1, 6);
        setSuggestions(result.data);
        setSelectedIndex(-1);
      } catch (error) {
        console.error('Search error:', error);
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSuggestions();
  }, [debouncedQuery]);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsOpen(false);
    if (query.trim()) {
      saveRecentSearch(query.trim());
      setRecentSearches(getRecentSearches());
      router.push(`/?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push('/');
    }
  };

  const handleRecentClick = (q: string) => {
    setQuery(q);
    setIsOpen(false);
    saveRecentSearch(q);
    setRecentSearches(getRecentSearches());
    router.push(`/?q=${encodeURIComponent(q)}`);
  };

  const handleClearRecent = (e: React.MouseEvent) => {
    e.stopPropagation();
    clearRecentSearches();
    setRecentSearches([]);
  };

  const totalItems = suggestions.length > 0
    ? suggestions.length
    : recentSearches.length + popularTags.length;

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!isOpen) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex((prev) => (prev < totalItems - 1 ? prev + 1 : prev));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        break;
      case 'Enter':
        if (selectedIndex >= 0) {
          e.preventDefault();
          if (suggestions.length > 0) {
            const selected = suggestions[selectedIndex];
            if (selected) {
              router.push(`/skill?id=${selected.id}`);
              setIsOpen(false);
            }
          } else if (selectedIndex < recentSearches.length) {
            handleRecentClick(recentSearches[selectedIndex]);
          } else {
            const tagIndex = selectedIndex - recentSearches.length;
            const tag = popularTags[tagIndex];
            if (tag) {
              router.push(`/tag?name=${encodeURIComponent(tag.name)}`);
              setIsOpen(false);
            }
          }
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setSelectedIndex(-1);
        break;
    }
  }, [isOpen, suggestions, selectedIndex, router, totalItems, recentSearches, popularTags]);

  const highlightMatch = (text: string, searchQuery: string): React.ReactNode => {
    if (!searchQuery.trim()) return text;
    const tokens = searchQuery.trim().split(/\s+/);

    const escapeRegex = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const tokenPatterns = tokens.filter(t => t.length > 0).map(t => escapeRegex(t));
    if (tokenPatterns.length === 0) return text;

    const regex = new RegExp(`(${tokenPatterns.join('|')})`, 'gi');
    const parts: string[] = text.split(regex);

    return parts.map((part, i) =>
      regex.test(part) ? (
        <span key={i} className="bg-yellow-200 dark:bg-yellow-800 text-yellow-900 dark:text-yellow-100">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  const showEmptyState = query.trim().length < 2 && (recentSearches.length > 0 || popularTags.length > 0);
  const showSuggestions = suggestions.length > 0;

  return (
    <div ref={containerRef} className="w-full relative">
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder="스킬, 태그 검색... (Ctrl+K)"
            className="w-full px-3 py-1.5 pl-9 border border-gray-300 dark:border-gray-600 rounded-lg
                       bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm
                       focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white dark:focus:bg-gray-600"
            autoComplete="off"
            aria-autocomplete="list"
            aria-expanded={isOpen}
            aria-controls="header-search-suggestions"
            aria-label="스킬 검색"
          />
          <svg
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          {isLoading && (
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2">
              <svg className="animate-spin h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
          )}
        </div>
      </form>

      {/* Dropdown */}
      {isOpen && (showSuggestions || showEmptyState) && (
        <div
          id="header-search-suggestions"
          className="absolute z-50 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg overflow-hidden"
          role="listbox"
        >
          {/* Search results */}
          {showSuggestions && (
            <>
              <div className="px-3 py-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900">
                검색 결과
              </div>
              {suggestions.map((skill, index) => {
                const displayTitle = skill.title_ko || skill.title;
                const displayDesc = skill.description_ko || skill.description;
                const isSelected = index === selectedIndex;
                const tags = (skill as Skill & { tags?: string[] }).tags || [];

                return (
                  <Link
                    key={skill.id}
                    href={`/skill?id=${skill.id}`}
                    className={`block px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                      isSelected ? 'bg-blue-50 dark:bg-blue-900/30' : ''
                    }`}
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      saveRecentSearch(query.trim());
                      setIsOpen(false);
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900 dark:text-white text-sm flex-1">
                        {highlightMatch(displayTitle, query)}
                      </span>
                      {tags.length > 0 && (
                        <span className="text-xs px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded">
                          {tags[0]}
                        </span>
                      )}
                    </div>
                    {displayDesc && (
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-1">
                        {displayDesc}
                      </div>
                    )}
                  </Link>
                );
              })}
            </>
          )}

          {/* Empty state: recent searches + popular tags */}
          {showEmptyState && !showSuggestions && (
            <>
              {/* Recent searches */}
              {recentSearches.length > 0 && (
                <>
                  <div className="px-3 py-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900 flex items-center justify-between">
                    <span>최근 검색</span>
                    <button
                      onClick={handleClearRecent}
                      className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    >
                      지우기
                    </button>
                  </div>
                  {recentSearches.map((q, index) => {
                    const isSelected = index === selectedIndex;
                    return (
                      <button
                        key={q}
                        onClick={() => handleRecentClick(q)}
                        className={`w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center gap-2 ${
                          isSelected ? 'bg-blue-50 dark:bg-blue-900/30' : ''
                        }`}
                        role="option"
                        aria-selected={isSelected}
                      >
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-sm text-gray-700 dark:text-gray-300">{q}</span>
                      </button>
                    );
                  })}
                </>
              )}

              {/* Popular tags */}
              {popularTags.length > 0 && (
                <>
                  <div className="px-3 py-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900">
                    인기 태그
                  </div>
                  <div className="px-3 py-2 flex flex-wrap gap-1.5">
                    {popularTags.map((tag, index) => {
                      const actualIndex = recentSearches.length + index;
                      const isSelected = actualIndex === selectedIndex;
                      return (
                        <Link
                          key={tag.name}
                          href={`/tag?name=${encodeURIComponent(tag.name)}`}
                          onClick={() => setIsOpen(false)}
                          className={`px-2 py-1 text-xs rounded-full transition-colors ${
                            isSelected
                              ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                              : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                          }`}
                          role="option"
                          aria-selected={isSelected}
                        >
                          #{tag.name}
                        </Link>
                      );
                    })}
                  </div>
                </>
              )}
            </>
          )}

          {/* No results */}
          {query.trim().length >= 2 && !isLoading && suggestions.length === 0 && (
            <div className="px-3 py-4 text-sm text-gray-500 dark:text-gray-400 text-center">
              "{query}"에 대한 검색 결과가 없습니다
            </div>
          )}
        </div>
      )}
    </div>
  );
}
