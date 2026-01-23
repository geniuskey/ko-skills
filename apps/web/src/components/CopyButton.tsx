'use client';

import { useState } from 'react';
import { useToast } from '@/contexts/ToastContext';

interface CopyButtonProps {
  content: string;
  className?: string;
  label?: string;
}

export default function CopyButton({ content, className = '', label = '복사' }: CopyButtonProps) {
  const [isCopying, setIsCopying] = useState(false);
  const toast = useToast();

  const handleCopy = async () => {
    setIsCopying(true);
    try {
      await navigator.clipboard.writeText(content);
      toast.success('클립보드에 복사되었습니다');
    } catch {
      // Fallback for older browsers
      try {
        const textArea = document.createElement('textarea');
        textArea.value = content;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        toast.success('클립보드에 복사되었습니다');
      } catch {
        toast.error('복사에 실패했습니다');
      }
    } finally {
      setIsCopying(false);
    }
  };

  return (
    <button
      onClick={handleCopy}
      disabled={isCopying}
      className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors
        bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300
        hover:bg-gray-200 dark:hover:bg-gray-600
        disabled:opacity-50 ${className}`}
      title="스킬 내용 복사"
    >
      {isCopying ? (
        <>
          <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span>복사 중...</span>
        </>
      ) : (
        <>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
