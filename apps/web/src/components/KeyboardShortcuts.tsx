'use client';

import { useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

export default function KeyboardShortcuts() {
  const router = useRouter();

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    // Don't trigger shortcuts when typing in input fields
    const target = event.target as HTMLElement;
    if (
      target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.isContentEditable
    ) {
      return;
    }

    // Check for modifier keys
    const isCmd = event.metaKey || event.ctrlKey;

    // "/" or Cmd+K - Focus search
    if (event.key === '/' || (isCmd && event.key === 'k')) {
      event.preventDefault();
      const searchInput = document.querySelector('input[type="search"], input[placeholder*="검색"]') as HTMLInputElement;
      if (searchInput) {
        searchInput.focus();
        searchInput.select();
      }
      return;
    }

    // "h" - Go home
    if (event.key === 'h' && !isCmd) {
      router.push('/');
      return;
    }

    // "b" - Go to bookmarks
    if (event.key === 'b' && !isCmd) {
      router.push('/bookmarks');
      return;
    }

    // Escape - Blur current element
    if (event.key === 'Escape') {
      (document.activeElement as HTMLElement)?.blur();
      return;
    }

    // "t" - Scroll to top
    if (event.key === 't' && !isCmd) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
  }, [router]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // This component doesn't render anything
  return null;
}
