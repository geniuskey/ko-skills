#!/usr/bin/env node

/**
 * Fetch GitHub stars for all unique repositories and update skills
 *
 * Usage: node scripts/update-github-stars.js
 */

const API_URL = process.env.API_URL || 'https://ko-skills-worker.geniuskey.workers.dev';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN; // Optional, but helps with rate limits

async function fetchAllSkills() {
  const allSkills = [];
  let page = 1;
  const limit = 100;

  while (true) {
    const response = await fetch(`${API_URL}/api/skills?limit=${limit}&page=${page}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch skills: ${response.status}`);
    }
    const data = await response.json();
    allSkills.push(...data.data);

    if (data.pagination.page >= data.pagination.totalPages) {
      break;
    }
    page++;
  }

  return allSkills;
}

async function fetchGitHubStars(repoFullName) {
  const headers = {
    'Accept': 'application/vnd.github.v3+json',
    'User-Agent': 'ko-skills-updater',
  };

  if (GITHUB_TOKEN) {
    headers['Authorization'] = `token ${GITHUB_TOKEN}`;
  }

  const response = await fetch(`https://api.github.com/repos/${repoFullName}`, { headers });

  if (response.status === 404) {
    console.log(`  ⚠️ Repository not found: ${repoFullName}`);
    return null;
  }

  if (!response.ok) {
    const remaining = response.headers.get('x-ratelimit-remaining');
    if (remaining === '0') {
      const resetTime = response.headers.get('x-ratelimit-reset');
      const resetDate = new Date(parseInt(resetTime) * 1000);
      console.log(`  ⚠️ Rate limited. Resets at: ${resetDate.toLocaleTimeString()}`);
      return null;
    }
    throw new Error(`GitHub API error: ${response.status}`);
  }

  const data = await response.json();
  return data.stargazers_count;
}

async function batchUpdateStars(updates) {
  const headers = {
    'Content-Type': 'application/json',
  };

  if (ADMIN_PASSWORD) {
    headers['X-Admin-Password'] = ADMIN_PASSWORD;
  }

  const response = await fetch(`${API_URL}/api/admin/skills/batch-stars`, {
    method: 'PATCH',
    headers,
    body: JSON.stringify({ updates }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to batch update stars: ${response.status} - ${error}`);
  }

  return response.json();
}

function extractRepoFromUrl(repoUrl) {
  if (!repoUrl) return null;
  const match = repoUrl.match(/github\.com\/([^/]+\/[^/]+)/);
  return match ? match[1] : null;
}

async function main() {
  console.log('⭐ Updating GitHub stars...\n');
  console.log(`API URL: ${API_URL}`);
  console.log(`GitHub Token: ${GITHUB_TOKEN ? 'Set' : 'Not set (may hit rate limits)'}\n`);

  // Fetch all skills
  console.log('Fetching skills from database...');
  const skills = await fetchAllSkills();
  console.log(`Found ${skills.length} skills\n`);

  // Group skills by repository
  const repoSkills = new Map();
  for (const skill of skills) {
    const repoName = extractRepoFromUrl(skill.repo_url);
    if (repoName) {
      if (!repoSkills.has(repoName)) {
        repoSkills.set(repoName, []);
      }
      repoSkills.get(repoName).push(skill.id);
    }
  }

  console.log(`Found ${repoSkills.size} unique repositories\n`);

  // Fetch stars for each repository
  const repoStars = new Map();
  for (const [repoName, skillIds] of repoSkills) {
    console.log(`Fetching stars for ${repoName}...`);
    const stars = await fetchGitHubStars(repoName);
    if (stars !== null) {
      console.log(`  ⭐ ${stars.toLocaleString()} stars (${skillIds.length} skills)`);
      repoStars.set(repoName, stars);
    }

    // Small delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  console.log('\nUpdating skills in database...');

  // Prepare batch updates
  const updates = [];
  for (const [repoName, stars] of repoStars) {
    updates.push({
      repo_url: `https://github.com/${repoName}`,
      stars,
    });
  }

  try {
    const result = await batchUpdateStars(updates);
    console.log(`✅ ${result.message}`);
  } catch (error) {
    console.log(`❌ Batch update failed: ${error.message}`);
  }

  console.log('\n' + '─'.repeat(50));
}

main().catch(console.error);
