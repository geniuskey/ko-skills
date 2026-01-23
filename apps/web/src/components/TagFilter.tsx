'use client';

import { useState, useEffect } from 'react';
import { getTags, type TagInfo } from '@/lib/api';

interface TagFilterProps {
  selectedTags: string[];
  onTagsChange: (tags: string[]) => void;
  maxVisible?: number;
}

export default function TagFilter({
  selectedTags,
  onTagsChange,
  maxVisible = 15,
}: TagFilterProps) {
  const [tags, setTags] = useState<TagInfo[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTags()
      .then((result) => setTags(result.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const toggleTag = (tagName: string) => {
    if (selectedTags.includes(tagName)) {
      onTagsChange(selectedTags.filter((t) => t !== tagName));
    } else {
      onTagsChange([...selectedTags, tagName]);
    }
  };

  const clearTags = () => {
    onTagsChange([]);
  };

  if (loading) {
    return (
      <div className="flex gap-2 flex-wrap">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="h-7 w-16 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"
          />
        ))}
      </div>
    );
  }

  const visibleTags = showAll ? tags : tags.slice(0, maxVisible);
  const hasMore = tags.length > maxVisible;

  return (
    <div className="space-y-3">
      {/* Selected tags (filter chips) */}
      {selectedTags.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-gray-500 dark:text-gray-400">활성 필터:</span>
          {selectedTags.map((tag) => (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className="inline-flex items-center gap-1 px-3 py-1 text-sm bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors"
            >
              {tag}
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          ))}
          <button
            onClick={clearTags}
            className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 underline"
          >
            모두 지우기
          </button>
        </div>
      )}

      {/* Tag list */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-sm text-gray-500 dark:text-gray-400 mr-1">태그:</span>
        {visibleTags.map((tag) => {
          const isSelected = selectedTags.includes(tag.name);
          return (
            <button
              key={tag.name}
              onClick={() => toggleTag(tag.name)}
              className={`inline-flex items-center gap-1 px-3 py-1 text-sm rounded-full transition-colors ${
                isSelected
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {tag.name}
              <span
                className={`text-xs ${
                  isSelected ? 'text-blue-100' : 'text-gray-400 dark:text-gray-500'
                }`}
              >
                {tag.count}
              </span>
            </button>
          );
        })}
        {hasMore && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-sm text-blue-500 hover:text-blue-600 dark:hover:text-blue-400"
          >
            {showAll ? '접기' : `+${tags.length - maxVisible}개 더보기`}
          </button>
        )}
      </div>
    </div>
  );
}
