/**
 * API Layer
 *
 * Re-exports data provider functions for backward compatibility.
 * Also includes client-side only functions (likes, notes) that use localStorage.
 */

// Re-export everything from data provider
export {
  getSkills,
  getSkillById,
  searchSkills,
  getRelatedSkills,
  getAdjacentSkills,
  getRepos,
  getTags,
  getBookmarks,
} from './data';

export type { SkillsParams, RepoInfo, TagInfo } from './data';

// Bookmarks are now fully managed in localStorage (see lib/bookmarks.ts)
// These functions are kept for API compatibility but delegate to localStorage

// Note: bookmarks are managed via lib/bookmarks.ts, imported functions kept for compatibility

export async function addBookmark(_skillId: number | string): Promise<{ success: boolean }> {
  // Bookmarks are managed via lib/bookmarks.ts
  return { success: true };
}

export async function removeBookmark(_skillId: number | string): Promise<{ success: boolean }> {
  // Bookmarks are managed via lib/bookmarks.ts
  return { success: true };
}

// Notes are now managed in localStorage
const NOTES_STORAGE_KEY = 'ko-skills-notes';

interface LocalNote {
  id: number;
  skill_id: number;
  note: string;
  created_at: string;
  updated_at: string;
}

function getLocalNotes(): LocalNote[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(NOTES_STORAGE_KEY);
    if (!data) return [];
    const notes = JSON.parse(data);
    // Normalize old string IDs to numbers
    return notes.map((n: { skill_id: string | number; id: number; note: string; created_at: string; updated_at: string }) => ({
      ...n,
      skill_id: typeof n.skill_id === 'string' ? parseInt(n.skill_id, 10) : n.skill_id,
    }));
  } catch {
    return [];
  }
}

function saveLocalNotes(notes: LocalNote[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
}

export async function getNotes(skillId: number | string) {
  const numId = typeof skillId === 'string' ? parseInt(skillId, 10) : skillId;
  const notes = getLocalNotes().filter(n => n.skill_id === numId);
  return { data: notes };
}

export async function createNote(skillId: number | string, note: string) {
  const numId = typeof skillId === 'string' ? parseInt(skillId, 10) : skillId;
  const notes = getLocalNotes();
  const now = new Date().toISOString();
  const newNote: LocalNote = {
    id: Date.now(),
    skill_id: numId,
    note,
    created_at: now,
    updated_at: now,
  };
  notes.unshift(newNote);
  saveLocalNotes(notes);
  return { success: true, data: newNote };
}

export async function updateNote(noteId: number, note: string) {
  const notes = getLocalNotes();
  const index = notes.findIndex(n => n.id === noteId);
  if (index === -1) {
    throw new Error('Note not found');
  }
  notes[index] = {
    ...notes[index],
    note,
    updated_at: new Date().toISOString(),
  };
  saveLocalNotes(notes);
  return { success: true, data: notes[index] };
}

export async function deleteNote(noteId: number) {
  const notes = getLocalNotes().filter(n => n.id !== noteId);
  saveLocalNotes(notes);
  return { success: true };
}

// Like functionality using localStorage
const LIKES_STORAGE_KEY = 'ko-skills-likes';

function getLikedSkillIds(): number[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(LIKES_STORAGE_KEY);
    if (!data) return [];
    const ids = JSON.parse(data);
    // Normalize old string IDs to numbers
    return ids.map((id: string | number) => typeof id === 'string' ? parseInt(id, 10) : id);
  } catch {
    return [];
  }
}

function saveLikedSkillIds(ids: number[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(ids));
}

export function isLiked(skillId: number | string): boolean {
  const numId = typeof skillId === 'string' ? parseInt(skillId, 10) : skillId;
  return getLikedSkillIds().includes(numId);
}

export async function likeSkill(skillId: number | string): Promise<{ success: boolean; stars: number }> {
  const numId = typeof skillId === 'string' ? parseInt(skillId, 10) : skillId;
  const liked = getLikedSkillIds();
  if (!liked.includes(numId)) {
    liked.push(numId);
    saveLikedSkillIds(liked);
  }
  // In static mode, we can't actually update the star count on the server
  // Just return a fake increment
  return { success: true, stars: liked.length };
}

export async function unlikeSkill(skillId: number | string): Promise<{ success: boolean; stars: number }> {
  const numId = typeof skillId === 'string' ? parseInt(skillId, 10) : skillId;
  const liked = getLikedSkillIds().filter(id => id !== numId);
  saveLikedSkillIds(liked);
  return { success: true, stars: Math.max(0, liked.length) };
}
