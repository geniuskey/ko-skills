#!/usr/bin/env node

/**
 * Generate sitemap.xml for SEO
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITE_URL = 'https://ko-skills.pages.dev';
const OUTPUT_DIR = path.join(__dirname, '..', 'apps', 'web', 'public');
const DATA_DIR = path.join(OUTPUT_DIR, 'data');

function generateSitemap() {
  const today = new Date().toISOString().split('T')[0];
  
  // Read skills data
  const skillsData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'skills.json'), 'utf-8'));
  const skills = skillsData.data || [];
  
  // Read tags data
  const tagsData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'tags.json'), 'utf-8'));
  const tags = tagsData.data || [];
  
  // Read repos data
  const reposData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'repos.json'), 'utf-8'));
  const repos = reposData.data || [];

  const urls = [];
  
  // Homepage (highest priority)
  urls.push({
    loc: SITE_URL,
    lastmod: today,
    changefreq: 'daily',
    priority: '1.0',
  });
  
  // Main pages
  urls.push({
    loc: `${SITE_URL}/tag`,
    lastmod: today,
    changefreq: 'weekly',
    priority: '0.8',
  });
  
  urls.push({
    loc: `${SITE_URL}/repo`,
    lastmod: today,
    changefreq: 'weekly',
    priority: '0.8',
  });
  
  urls.push({
    loc: `${SITE_URL}/bookmarks`,
    lastmod: today,
    changefreq: 'weekly',
    priority: '0.5',
  });
  
  // Individual skill pages
  for (const skill of skills) {
    urls.push({
      loc: `${SITE_URL}/skill/${skill.id}`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.7',
    });
  }
  
  // Tag pages
  for (const tag of tags) {
    const encodedTag = encodeURIComponent(tag.name);
    urls.push({
      loc: `${SITE_URL}/?tag=${encodedTag}`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.6',
    });
  }

  // Generate XML
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  fs.writeFileSync(path.join(OUTPUT_DIR, 'sitemap.xml'), xml);
  console.log(`Generated sitemap.xml with ${urls.length} URLs`);
}

generateSitemap();
