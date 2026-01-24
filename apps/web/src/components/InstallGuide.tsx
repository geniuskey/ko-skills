'use client';

import { useState } from 'react';

interface InstallGuideProps {
  repo: string; // owner/repo format (e.g., "vercel/next.js")
}

export default function InstallGuide({ repo }: InstallGuideProps) {
  const [copied, setCopied] = useState<string | null>(null);

  const commands = [
    {
      id: 'npx',
      label: 'npx',
      command: `npx skills add ${repo}`,
    },
    {
      id: 'bunx',
      label: 'bunx',
      command: `bunx skills add ${repo}`,
    },
    {
      id: 'pnpm',
      label: 'pnpm',
      command: `pnpm dlx skills add ${repo}`,
    },
  ];

  const handleCopy = async (id: string, command: string) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(id);
      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
        설치 방법
      </h3>
      <div className="space-y-2">
        {commands.map(({ id, label, command }) => (
          <div key={id} className="flex items-center gap-2">
            <span className="text-xs text-gray-500 dark:text-gray-400 w-20 flex-shrink-0">
              {label}
            </span>
            <div className="flex-1 flex items-center gap-2 bg-gray-900 dark:bg-gray-950 rounded-lg px-3 py-2 font-mono text-sm">
              <code className="flex-1 text-green-400 overflow-x-auto whitespace-nowrap scrollbar-thin">
                {command}
              </code>
              <button
                onClick={() => handleCopy(id, command)}
                className="flex-shrink-0 p-1 hover:bg-gray-700 rounded transition-colors"
                title="복사"
              >
                {copied === id ? (
                  <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 text-gray-400 hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
