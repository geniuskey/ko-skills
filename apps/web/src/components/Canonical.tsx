'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

const siteUrl = 'https://ko-skills.pages.dev';
// Query parameters that pick the content of a page (/skill?id=, /tag?name=, /repo?name=).
// Everything else (utm_*, view mode...) is left out of the canonical address.
const CONTENT_PARAMS = ['id', 'name'];

/**
 * The site is a static export, so pages like /skill?id=… share one HTML file
 * and cannot carry their own canonical at build time. This sets it in the
 * browser from the current address instead; search engines render it.
 */
export default function Canonical() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const kept = new URLSearchParams();
    for (const key of CONTENT_PARAMS) {
      const value = searchParams.get(key);
      if (value) kept.set(key, value);
    }
    const query = kept.toString();
    const href = `${siteUrl}${pathname === '/' ? '/' : pathname.replace(/\/$/, '')}${query ? `?${query}` : ''}`;

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = href;
  }, [pathname, searchParams]);

  return null;
}
