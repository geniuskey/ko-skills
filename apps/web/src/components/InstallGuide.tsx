'use client';

import { useState } from 'react';

interface InstallGuideProps {
  repo: string; // owner/repo format (e.g., "vercel/next.js")
}

type PackageManager = 'npx' | 'bunx' | 'pnpm';

export default function InstallGuide({ repo }: InstallGuideProps) {
  const [copied, setCopied] = useState(false);
  const [pm, setPm] = useState<PackageManager>('npx');

  const commands: Record<PackageManager, string> = {
    npx: `npx skills add ${repo}`,
    bunx: `bunx skills add ${repo}`,
    pnpm: `pnpm dlx skills add ${repo}`,
  };

  const command = commands[pm];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-500 dark:text-gray-400 flex-shrink-0">설치:</span>
      <select
        value={pm}
        onChange={(e) => setPm(e.target.value as PackageManager)}
        className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded px-2 py-1 border-none focus:ring-1 focus:ring-blue-500"
      >
        <option value="npx">npx</option>
        <option value="bunx">bunx</option>
        <option value="pnpm">pnpm</option>
      </select>
      <div className="flex-1 flex items-center gap-2 bg-gray-900 dark:bg-gray-950 rounded px-3 py-1.5 font-mono text-sm min-w-0">
        <code className="flex-1 text-green-400 overflow-x-auto whitespace-nowrap text-xs">
          {command}
        </code>
        <button
          onClick={handleCopy}
          className="flex-shrink-0 p-1 hover:bg-gray-700 rounded transition-colors"
          title="복사"
        >
          {copied ? (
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
  );
}
