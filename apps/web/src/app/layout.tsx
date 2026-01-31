import type { Metadata } from 'next';
import Script from 'next/script';
import Link from 'next/link';
import { Suspense } from 'react';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { ToastProvider } from '@/contexts/ToastContext';
import ThemeToggle from '@/components/ThemeToggle';
import HeaderSearch from '@/components/HeaderSearch';
import ToastContainer from '@/components/Toast';
import ScrollToTop from '@/components/ScrollToTop';
import MobileNav from '@/components/MobileNav';
import KeyboardShortcuts from '@/components/KeyboardShortcuts';
import InstallPrompt from '@/components/InstallPrompt';
import './globals.css';

const GA_TRACKING_ID = 'G-HP75SY6RD2';
const ADSENSE_CLIENT_ID = 'ca-pub-8875229970706467';

const siteUrl = 'https://ko-skills.pages.dev';

export const metadata: Metadata = {
  title: {
    default: 'Ko-Skills - AI 에이전트 스킬 라이브러리',
    template: '%s | Ko-Skills',
  },
  description: 'Claude, ChatGPT, Gemini 등 AI 에이전트를 위한 고품질 한국어 스킬 모음. 프론트엔드 디자인, 코드 리뷰, Git 워크플로우, 브라우저 자동화 등 99개 이상의 스킬을 검색하고 활용하세요.',
  keywords: [
    'AI 에이전트',
    'AI Skills',
    'Claude Skills',
    'ChatGPT 프롬프트',
    'Gemini',
    'MCP',
    '한국어 AI 스킬',
    '프롬프트 엔지니어링',
    '개발 도구',
    '코드 리뷰',
    'Git 워크플로우',
    '프론트엔드',
    'AI 자동화',
  ],
  authors: [{ name: 'Euiyun Kim' }],
  creator: 'Euiyun Kim',
  publisher: 'Ko-Skills',
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/icons/icon-192x192.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: siteUrl,
    siteName: 'Ko-Skills',
    title: 'Ko-Skills - AI 에이전트 스킬 라이브러리',
    description: 'Claude, ChatGPT, Gemini 등 AI 에이전트를 위한 고품질 한국어 스킬 모음. 99개 이상의 스킬을 검색하고 활용하세요.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Ko-Skills - AI 에이전트 스킬 라이브러리',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ko-Skills - AI 에이전트 스킬 라이브러리',
    description: 'Claude, ChatGPT, Gemini 등 AI 에이전트를 위한 고품질 한국어 스킬 모음',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  category: 'technology',
  classification: 'AI Tools',
};

// JSON-LD Structured Data for WebSite
const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  name: 'Ko-Skills',
  description: 'AI 에이전트를 위한 고품질 한국어 스킬 라이브러리',
  url: siteUrl,
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${siteUrl}/?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
  publisher: {
    '@type': 'Person',
    name: 'Euiyun Kim',
  },
  inLanguage: 'ko-KR',
};

// JSON-LD for SoftwareApplication (the skill library itself)
const softwareJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': `${siteUrl}/#application`,
  name: 'Ko-Skills',
  description: 'Claude, ChatGPT, Gemini 등 AI 에이전트를 위한 한국어 스킬 라이브러리',
  url: siteUrl,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'KRW',
  },
  author: {
    '@type': 'Person',
    name: 'Euiyun Kim',
  },
  inLanguage: 'ko-KR',
};

// JSON-LD for ItemList (collection of skills)
const itemListJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': `${siteUrl}/#skills`,
  name: 'AI 에이전트 스킬 목록',
  description: '99개 이상의 고품질 한국어 AI 스킬',
  numberOfItems: 99,
  itemListOrder: 'https://schema.org/ItemListOrderDescending',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        {/* Google Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_TRACKING_ID}');
          `}
        </Script>
        {/* Google AdSense */}
        <Script
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        {/* PWA Meta Tags */}
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#3b82f6" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Ko-Skills" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content="#3b82f6" />
        <meta name="msapplication-tap-highlight" content="no" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([websiteJsonLd, softwareJsonLd, itemListJsonLd]) }}
        />
      </head>
      <body className="min-h-screen bg-gray-50 dark:bg-gray-900" suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme') || 'system';
                  var isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
                  if (isDark) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <ThemeProvider>
          <ToastProvider>
            {/* Skip to content link for accessibility */}
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-lg focus:outline-none"
            >
              본문으로 건너뛰기
            </a>
            <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-40">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
                <nav className="flex items-center gap-4">
                  <Link href="/" className="text-xl font-bold text-gray-900 dark:text-white flex-shrink-0">
                    Ko-Skills
                  </Link>
                  <div className="flex-1 max-w-md hidden md:block">
                    <Suspense fallback={<div className="h-8 bg-gray-100 dark:bg-gray-700 rounded-lg animate-pulse" />}>
                      <HeaderSearch />
                    </Suspense>
                  </div>
                  <div className="flex items-center gap-4 ml-auto">
                    <Link
                      href="/tag"
                      className="hidden md:block text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                    >
                      태그
                    </Link>
                    <Link
                      href="/bookmarks"
                      className="hidden md:block text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                    >
                      북마크
                    </Link>
                    <ThemeToggle />
                  </div>
                </nav>
              </div>
            </header>
            <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8" tabIndex={-1}>{children}</main>
            <footer className="hidden md:block bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-auto">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-sm text-gray-500">
                © 2026 Euiyun Kim
              </div>
            </footer>
            <MobileNav />
            <ToastContainer />
            <ScrollToTop />
            <KeyboardShortcuts />
            <InstallPrompt />
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
