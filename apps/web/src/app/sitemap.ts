import type { MetadataRoute } from 'next';

const siteUrl = 'https://ko-skills.pages.dev';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${siteUrl}/bookmarks`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.5,
    },
  ];

  // Fetch all skills for dynamic pages
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || 'https://ko-skills-worker.geniuskey.workers.dev'}/api/skills?limit=100`
    );

    if (response.ok) {
      const data = await response.json();
      const skillPages: MetadataRoute.Sitemap = data.data.map((skill: { id: string; updated_at?: string }) => ({
        url: `${siteUrl}/skill?id=${skill.id}`,
        lastModified: skill.updated_at ? new Date(skill.updated_at) : new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      }));

      return [...staticPages, ...skillPages];
    }
  } catch (error) {
    console.error('Failed to fetch skills for sitemap:', error);
  }

  return staticPages;
}
