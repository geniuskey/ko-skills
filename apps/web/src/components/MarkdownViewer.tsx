'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/cjs/styles/prism';

export type ViewMode = 'preview' | 'md';

interface FrontmatterData {
  [key: string]: string;
}

// Parse YAML frontmatter from markdown content
function parseFrontmatter(content: string): { frontmatter: FrontmatterData | null; body: string } {
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);
  if (!frontmatterMatch) {
    return { frontmatter: null, body: content };
  }

  const frontmatterText = frontmatterMatch[1];
  const body = content.slice(frontmatterMatch[0].length).trim();

  const frontmatter: FrontmatterData = {};
  const lines = frontmatterText.split('\n');

  for (const line of lines) {
    const colonIndex = line.indexOf(':');
    if (colonIndex > 0) {
      const key = line.slice(0, colonIndex).trim();
      let value = line.slice(colonIndex + 1).trim();
      // Remove surrounding quotes if present
      if ((value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      frontmatter[key] = value;
    }
  }

  return { frontmatter, body };
}

// Label mapping for frontmatter keys
const frontmatterLabels: Record<string, string> = {
  name: '이름',
  description: '설명',
  license: '라이선스',
  author: '작성자',
  version: '버전',
};

interface MarkdownViewerProps {
  content: string;
  className?: string;
  viewMode?: ViewMode;
  showToggle?: boolean;
}

export default function MarkdownViewer({ content, className = '', viewMode: controlledViewMode, showToggle = true }: MarkdownViewerProps) {
  const [internalViewMode, setInternalViewMode] = useState<ViewMode>('preview');
  const viewMode = controlledViewMode ?? internalViewMode;
  const setViewMode = setInternalViewMode;
  const [isDark, setIsDark] = useState(false);

  // Parse frontmatter and body
  const { frontmatter, body } = parseFrontmatter(content);

  // Detect dark mode
  if (typeof window !== 'undefined') {
    const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    if (darkModeQuery.matches !== isDark) {
      setIsDark(darkModeQuery.matches);
    }
  }

  const viewModeButtons: { mode: ViewMode; label: string }[] = [
    { mode: 'preview', label: 'Preview' },
    { mode: 'md', label: 'MD' },
  ];

  const renderFrontmatterTable = () => {
    if (!frontmatter || Object.keys(frontmatter).length === 0) return null;

    return (
      <div className="mb-6 overflow-x-auto">
        <table className="w-full border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
          <tbody>
            {Object.entries(frontmatter).map(([key, value]) => (
              <tr key={key} className="border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                <td className="px-4 py-3 bg-gray-50 dark:bg-gray-800 font-medium text-sm text-gray-700 dark:text-gray-300 w-32 whitespace-nowrap">
                  {frontmatterLabels[key] || key}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                  {value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const renderMarkdown = () => (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        code({ className, children, ...props }) {
          const match = /language-(\w+)/.exec(className || '');
          const isInline = !match && !String(children).includes('\n');

          if (isInline) {
            return (
              <code
                className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-sm font-mono"
                {...props}
              >
                {children}
              </code>
            );
          }

          return (
            <SyntaxHighlighter
              style={isDark ? oneDark : oneLight}
              language={match ? match[1] : 'text'}
              PreTag="div"
              className="rounded-lg text-sm"
            >
              {String(children).replace(/\n$/, '')}
            </SyntaxHighlighter>
          );
        },
        h1: ({ children }) => (
          <h1 className="text-2xl font-bold mt-6 mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            {children}
          </h1>
        ),
        h2: ({ children }) => (
          <h2 className="text-xl font-bold mt-5 mb-3 pb-1 border-b border-gray-200 dark:border-gray-700">
            {children}
          </h2>
        ),
        h3: ({ children }) => (
          <h3 className="text-lg font-semibold mt-4 mb-2">{children}</h3>
        ),
        h4: ({ children }) => (
          <h4 className="text-base font-semibold mt-3 mb-2">{children}</h4>
        ),
        p: ({ children }) => (
          <p className="my-3 leading-7">{children}</p>
        ),
        ul: ({ children }) => (
          <ul className="my-3 ml-6 list-disc space-y-1">{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className="my-3 ml-6 list-decimal space-y-1">{children}</ol>
        ),
        li: ({ children }) => (
          <li className="leading-7">{children}</li>
        ),
        blockquote: ({ children }) => (
          <blockquote className="my-4 pl-4 border-l-4 border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 italic">
            {children}
          </blockquote>
        ),
        a: ({ href, children }) => (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            {children}
          </a>
        ),
        table: ({ children }) => (
          <div className="my-4 overflow-x-auto">
            <table className="min-w-full border border-gray-200 dark:border-gray-700">
              {children}
            </table>
          </div>
        ),
        thead: ({ children }) => (
          <thead className="bg-gray-50 dark:bg-gray-800">{children}</thead>
        ),
        th: ({ children }) => (
          <th className="px-4 py-2 text-left text-sm font-semibold border-b border-gray-200 dark:border-gray-700">
            {children}
          </th>
        ),
        td: ({ children }) => (
          <td className="px-4 py-2 text-sm border-b border-gray-200 dark:border-gray-700">
            {children}
          </td>
        ),
        hr: () => (
          <hr className="my-6 border-gray-200 dark:border-gray-700" />
        ),
        img: ({ src, alt }) => (
          <img
            src={src}
            alt={alt || ''}
            className="max-w-full h-auto my-4 rounded-lg"
          />
        ),
      }}
    >
      {body}
    </ReactMarkdown>
  );

  const renderRawMarkdown = () => (
    <pre className="whitespace-pre-wrap text-sm font-mono text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-900 p-4 rounded-lg overflow-x-auto">
      {content}
    </pre>
  );

  return (
    <div className={className}>
      {/* View mode toggle - only show if showToggle is true and no controlled viewMode */}
      {showToggle && !controlledViewMode && (
        <div className="flex items-center gap-1 mb-4 p-1 bg-gray-100 dark:bg-gray-700 rounded-lg w-fit">
          {viewModeButtons.map(({ mode, label }) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                viewMode === mode
                  ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {/* Content */}
      {viewMode === 'md' && (
        <div className="w-full">{renderRawMarkdown()}</div>
      )}

      {viewMode === 'preview' && (
        <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
          {renderFrontmatterTable()}
          {renderMarkdown()}
        </div>
      )}
    </div>
  );
}
