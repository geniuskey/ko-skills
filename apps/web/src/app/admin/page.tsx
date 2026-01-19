'use client';

import { useState, useEffect } from 'react';
import MarkdownViewer from '@/components/MarkdownViewer';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8787';

interface SkillForm {
  id: string;
  title: string;
  title_ko: string;
  description: string;
  description_ko: string;
  content: string;
  content_ko: string;
  source_url: string;
  repo_url: string;
  author: string;
  license: string;
}

const emptyForm: SkillForm = {
  id: '',
  title: '',
  title_ko: '',
  description: '',
  description_ko: '',
  content: '',
  content_ko: '',
  source_url: '',
  repo_url: '',
  author: '',
  license: '',
};

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [storedPassword, setStoredPassword] = useState('');
  const [form, setForm] = useState<SkillForm>(emptyForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [skills, setSkills] = useState<Array<{ id: string; title: string; title_ko: string | null; updated_at: string }>>([]);

  // Check for stored password on mount
  useEffect(() => {
    const saved = localStorage.getItem('admin_password');
    if (saved) {
      setStoredPassword(saved);
      setIsAuthenticated(true);
      fetchSkills(saved);
    }
  }, []);

  const fetchSkills = async (pwd: string) => {
    try {
      const res = await fetch(`${API_BASE}/api/admin/skills`, {
        headers: { 'X-Admin-Password': pwd },
      });
      if (res.ok) {
        const data = await res.json();
        setSkills(data.data || []);
      }
    } catch (err) {
      console.error('Failed to fetch skills:', err);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('admin_password', password);
    setStoredPassword(password);
    setIsAuthenticated(true);
    fetchSkills(password);
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_password');
    setStoredPassword('');
    setIsAuthenticated(false);
    setSkills([]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const res = await fetch(`${API_BASE}/api/admin/skills`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Admin-Password': storedPassword,
        },
        body: JSON.stringify({
          ...form,
          title_ko: form.title_ko || null,
          description: form.description || null,
          description_ko: form.description_ko || null,
          content: form.content || null,
          content_ko: form.content_ko || null,
          repo_url: form.repo_url || null,
          author: form.author || null,
          license: form.license || null,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage({ type: 'success', text: data.message });
        setForm(emptyForm);
        fetchSkills(storedPassword);
      } else {
        setMessage({ type: 'error', text: data.error?.message || 'Failed to save' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Network error' });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async (skillId: string) => {
    try {
      const res = await fetch(`${API_BASE}/api/skills/${skillId}`);
      if (res.ok) {
        const data = await res.json();
        const skill = data.data;
        setForm({
          id: skill.id,
          title: skill.title || '',
          title_ko: skill.title_ko || '',
          description: skill.description || '',
          description_ko: skill.description_ko || '',
          content: skill.content || '',
          content_ko: skill.content_ko || '',
          source_url: skill.source_url || '',
          repo_url: skill.repo_url || '',
          author: skill.author || '',
          license: skill.license || '',
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (err) {
      console.error('Failed to load skill:', err);
    }
  };

  const handleDelete = async (skillId: string) => {
    if (!confirm(`정말 "${skillId}" 스킬을 삭제하시겠습니까?`)) return;

    try {
      const res = await fetch(`${API_BASE}/api/admin/skills/${skillId}`, {
        method: 'DELETE',
        headers: { 'X-Admin-Password': storedPassword },
      });

      if (res.ok) {
        setMessage({ type: 'success', text: '삭제되었습니다' });
        fetchSkills(storedPassword);
      } else {
        const data = await res.json();
        setMessage({ type: 'error', text: data.error?.message || 'Failed to delete' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Network error' });
    }
  };

  const generateIdFromTitle = () => {
    const id = form.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
    setForm({ ...form, id });
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto mt-20">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">관리자 로그인</h1>
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="비밀번호"
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            autoFocus
          />
          <button
            type="submit"
            className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            로그인
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">스킬 관리</h1>
        <button
          onClick={handleLogout}
          className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        >
          로그아웃
        </button>
      </div>

      {message && (
        <div
          className={`p-4 rounded-lg ${
            message.type === 'success'
              ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
              : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
          }`}
        >
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          {form.id && skills.some((s) => s.id === form.id) ? '스킬 수정' : '새 스킬 추가'}
        </h2>

        {/* ID */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            ID (slug) *
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={form.id}
              onChange={(e) => setForm({ ...form, id: e.target.value })}
              placeholder="my-skill-name"
              pattern="^[a-z0-9-]+$"
              required
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
            />
            <button
              type="button"
              onClick={generateIdFromTitle}
              className="px-3 py-2 text-sm bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-500"
            >
              제목에서 생성
            </button>
          </div>
        </div>

        {/* Title */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Title (EN) *
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              제목 (KO)
            </label>
            <input
              type="text"
              value={form.title_ko}
              onChange={(e) => setForm({ ...form, title_ko: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
            />
          </div>
        </div>

        {/* Description */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Description (EN)
            </label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              설명 (KO)
            </label>
            <textarea
              value={form.description_ko}
              onChange={(e) => setForm({ ...form, description_ko: e.target.value })}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
            />
          </div>
        </div>

        {/* Source URL */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Source URL *
          </label>
          <input
            type="url"
            value={form.source_url}
            onChange={(e) => setForm({ ...form, source_url: e.target.value })}
            placeholder="https://skillsmp.com/skills/..."
            required
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
          />
        </div>

        {/* Repo URL, Author, License */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Repo URL
            </label>
            <input
              type="url"
              value={form.repo_url}
              onChange={(e) => setForm({ ...form, repo_url: e.target.value })}
              placeholder="https://github.com/..."
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Author
            </label>
            <input
              type="text"
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              License
            </label>
            <input
              type="text"
              value={form.license}
              onChange={(e) => setForm({ ...form, license: e.target.value })}
              placeholder="MIT"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
            />
          </div>
        </div>

        {/* Content KO */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              내용 (KO) - Markdown
            </label>
            <button
              type="button"
              onClick={() => setShowPreview(!showPreview)}
              className="text-sm text-blue-500 hover:text-blue-600"
            >
              {showPreview ? '편집' : '미리보기'}
            </button>
          </div>
          {showPreview ? (
            <div className="border border-gray-300 dark:border-gray-600 rounded-lg p-4 min-h-[200px] bg-white dark:bg-gray-700">
              {form.content_ko ? (
                <MarkdownViewer content={form.content_ko} />
              ) : (
                <p className="text-gray-400">내용이 없습니다</p>
              )}
            </div>
          ) : (
            <textarea
              value={form.content_ko}
              onChange={(e) => setForm({ ...form, content_ko: e.target.value })}
              rows={10}
              placeholder="마크다운 형식으로 작성..."
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm font-mono"
            />
          )}
        </div>

        {/* Content EN (collapsible) */}
        <details className="border border-gray-200 dark:border-gray-700 rounded-lg">
          <summary className="px-4 py-2 cursor-pointer text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50">
            Content (EN) - 선택사항
          </summary>
          <div className="p-4 pt-0">
            <textarea
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              rows={6}
              placeholder="English markdown content..."
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm font-mono"
            />
          </div>
        </details>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? '저장 중...' : '저장'}
          </button>
          <button
            type="button"
            onClick={() => setForm(emptyForm)}
            className="px-6 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600"
          >
            초기화
          </button>
        </div>
      </form>

      {/* Skills list */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          등록된 스킬 ({skills.length})
        </h2>
        <div className="space-y-2">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
            >
              <div>
                <span className="font-medium text-gray-900 dark:text-white">
                  {skill.title_ko || skill.title}
                </span>
                <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
                  ({skill.id})
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(skill.id)}
                  className="px-3 py-1 text-sm text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded"
                >
                  수정
                </button>
                <button
                  onClick={() => handleDelete(skill.id)}
                  className="px-3 py-1 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded"
                >
                  삭제
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
