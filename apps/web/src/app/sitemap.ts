import type { MetadataRoute } from 'next';
import fs from 'fs';
import path from 'path';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ko-skills.pages.dev';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}${basePath}/`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${siteUrl}${basePath}/bookmarks/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.5,
    },
  ];

  // Read skills from static JSON file
  try {
    const skillsPath = path.join(process.cwd(), 'public', 'data', 'skills.json');
    const skillsData = JSON.parse(fs.readFileSync(skillsPath, 'utf-8'));

    const skillPages: MetadataRoute.Sitemap = skillsData.data.map((skill: { id: string; updated_at?: string }) => ({
      url: `${siteUrl}${basePath}/skill/?id=${skill.id}`,
      lastModified: skill.updated_at ? new Date(skill.updated_at) : new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }));

    return [...staticPages, ...skillPages];
  } catch (error) {
    console.error('Failed to read skills for sitemap:', error);
  }

  return staticPages;
}
