/**
 * localStorage-based bookmark management
 */

const STORAGE_KEY = 'ko-skills-bookmarks';

export interface LocalBookmark {
  skill_id: number;
  created_at: string;
}

/**
 * Get all bookmarked skill IDs from localStorage
 */
export function getBookmarkIds(): number[] {
  if (typeof window === 'undefined') return [];

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    const bookmarks: LocalBookmark[] = JSON.parse(data);
    return bookmarks.map(b => typeof b.skill_id === 'string' ? parseInt(b.skill_id, 10) : b.skill_id);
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
    const bookmarks = JSON.parse(data);
    // Normalize old string IDs to numbers
    return bookmarks.map((b: { skill_id: string | number; created_at: string }) => ({
      skill_id: typeof b.skill_id === 'string' ? parseInt(b.skill_id, 10) : b.skill_id,
      created_at: b.created_at,
    }));
  } catch {
    return [];
  }
}

/**
 * Check if a skill is bookmarked
 */
export function isBookmarked(skillId: number | string): boolean {
  const numId = typeof skillId === 'string' ? parseInt(skillId, 10) : skillId;
  return getBookmarkIds().includes(numId);
}

/**
 * Add a bookmark
 */
export function addBookmark(skillId: number | string): void {
  if (typeof window === 'undefined') return;

  const numId = typeof skillId === 'string' ? parseInt(skillId, 10) : skillId;
  const bookmarks = getBookmarks();
  if (bookmarks.some(b => b.skill_id === numId)) return;

  bookmarks.unshift({
    skill_id: numId,
    created_at: new Date().toISOString(),
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));

  // Dispatch custom event for cross-component updates
  window.dispatchEvent(new CustomEvent('bookmarks-changed'));
}

/**
 * Remove a bookmark
 */
export function removeBookmark(skillId: number | string): void {
  if (typeof window === 'undefined') return;

  const numId = typeof skillId === 'string' ? parseInt(skillId, 10) : skillId;
  const bookmarks = getBookmarks().filter(b => b.skill_id !== numId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));

  // Dispatch custom event for cross-component updates
  window.dispatchEvent(new CustomEvent('bookmarks-changed'));
}

/**
 * Toggle bookmark state
 */
export function toggleBookmark(skillId: number | string): boolean {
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
