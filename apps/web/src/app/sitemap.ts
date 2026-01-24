import type { MetadataRoute } from 'next';
import fs from 'fs';
import path from 'path';

const siteUrl = 'https://ko-skills.pages.dev';

interface SkillData {
  id: string;
  updated_at?: string;
  stars?: number;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${siteUrl}/bookmarks`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.3,
    },
  ];

  // Read skills from static JSON file
  try {
    const skillsPath = path.join(process.cwd(), 'public', 'data', 'skills.json');
    const skillsData = JSON.parse(fs.readFileSync(skillsPath, 'utf-8'));

    const skillPages: MetadataRoute.Sitemap = skillsData.data.map((skill: SkillData) => {
      // Higher priority for popular skills
      const basePriority = 0.7;
      const starBonus = skill.stars ? Math.min(0.2, Math.log10(skill.stars + 1) / 20) : 0;

      return {
        url: `${siteUrl}/skill?id=${skill.id}`,
        lastModified: skill.updated_at ? new Date(skill.updated_at) : now,
        changeFrequency: 'weekly' as const,
        priority: Math.min(0.9, basePriority + starBonus),
      };
    });

    return [...staticPages, ...skillPages];
  } catch (error) {
    console.error('Failed to read skills for sitemap:', error);
  }

  return staticPages;
}
