'use client';

import { useState } from 'react';
import { createNote, updateNote, deleteNote } from '@/lib/api';

interface Note {
  id: number;
  note: string;
  created_at: string;
  updated_at: string;
}

interface NoteEditorProps {
  skillId: string;
  notes: Note[];
  onUpdate: () => void;
}

export default function NoteEditor({ skillId, notes, onUpdate }: NoteEditorProps) {
  const [newNote, setNewNote] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!newNote.trim()) return;
    setLoading(true);
    try {
      await createNote(skillId, newNote);
      setNewNote('');
      onUpdate();
    } catch (error) {
      console.error('Failed to create note:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (noteId: number) => {
    if (!editingText.trim()) return;
    setLoading(true);
    try {
      await updateNote(noteId, editingText);
      setEditingId(null);
      setEditingText('');
      onUpdate();
    } catch (error) {
      console.error('Failed to update note:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (noteId: number) => {
    if (!confirm('이 노트를 삭제하시겠습니까?')) return;
    setLoading(true);
    try {
      await deleteNote(noteId);
      onUpdate();
    } catch (error) {
      console.error('Failed to delete note:', error);
    } finally {
      setLoading(false);
    }
  };

  const startEditing = (note: Note) => {
    setEditingId(note.id);
    setEditingText(note.note);
  };

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-gray-900 dark:text-white">개인 노트</h3>

      {/* New note input */}
      <div className="space-y-2">
        <textarea
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="새 노트 작성..."
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                     bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                     focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={3}
        />
        <button
          onClick={handleCreate}
          disabled={loading || !newNote.trim()}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
        >
          노트 추가
        </button>
      </div>

      {/* Existing notes */}
      <div className="space-y-3">
        {notes.map((note) => (
          <div
            key={note.id}
            className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg"
          >
            {editingId === note.id ? (
              <div className="space-y-2">
                <textarea
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded
                             bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                  rows={3}
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => handleUpdate(note.id)}
                    disabled={loading}
                    className="px-3 py-1 bg-blue-500 text-white rounded text-sm"
                  >
                    저장
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="px-3 py-1 bg-gray-300 dark:bg-gray-500 text-gray-700 dark:text-white rounded text-sm"
                  >
                    취소
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="text-gray-800 dark:text-gray-200 whitespace-pre-wrap">
                  {note.note}
                </p>
                <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                  <span>{new Date(note.created_at).toLocaleDateString('ko-KR')}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEditing(note)}
                      className="hover:text-blue-500"
                    >
                      수정
                    </button>
                    <button
                      onClick={() => handleDelete(note.id)}
                      className="hover:text-red-500"
                    >
                      삭제
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
