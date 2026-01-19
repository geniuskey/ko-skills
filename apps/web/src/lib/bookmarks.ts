/**
 * localStorage-based bookmark management
 */

import type { Skill } from '@ko-skills/shared';

const STORAGE_KEY = 'ko-skills-bookmarks';

export interface LocalBookmark {
  skill_id: string;
  created_at: string;
}

/**
 * Get all bookmarked skill IDs from localStorage
 */
export function getBookmarkIds(): string[] {
  if (typeof window === 'undefined') return [];

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    const bookmarks: LocalBookmark[] = JSON.parse(data);
    return bookmarks.map(b => b.skill_id);
  } catch {
    return [];
  }
}

/**
 * Get all bookmarks with timestamps
 */
export function getBookmarks(): LocalBookmark[] {
  if (typeof window === 'undefined') return [];

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch {
    return [];
  }
}

/**
 * Check if a skill is bookmarked
 */
export function isBookmarked(skillId: string): boolean {
  return getBookmarkIds().includes(skillId);
}

/**
 * Add a bookmark
 */
export function addBookmark(skillId: string): void {
  if (typeof window === 'undefined') return;

  const bookmarks = getBookmarks();
  if (bookmarks.some(b => b.skill_id === skillId)) return;

  bookmarks.unshift({
    skill_id: skillId,
    created_at: new Date().toISOString(),
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));

  // Dispatch custom event for cross-component updates
  window.dispatchEvent(new CustomEvent('bookmarks-changed'));
}

/**
 * Remove a bookmark
 */
export function removeBookmark(skillId: string): void {
  if (typeof window === 'undefined') return;

  const bookmarks = getBookmarks().filter(b => b.skill_id !== skillId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));

  // Dispatch custom event for cross-component updates
  window.dispatchEvent(new CustomEvent('bookmarks-changed'));
}

/**
 * Toggle bookmark state
 */
export function toggleBookmark(skillId: string): boolean {
  if (isBookmarked(skillId)) {
    removeBookmark(skillId);
    return false;
  } else {
    addBookmark(skillId);
    return true;
  }
}

/**
 * Hook to subscribe to bookmark changes
 */
export function useBookmarkSync(callback: () => void) {
  if (typeof window === 'undefined') return;

  window.addEventListener('bookmarks-changed', callback);
  return () => window.removeEventListener('bookmarks-changed', callback);
}
