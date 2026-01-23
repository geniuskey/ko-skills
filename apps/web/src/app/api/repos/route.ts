/**
 * External Repos API
 *
 * GET  /api/repos - List all external repos
 * POST /api/repos - Add a new external repo
 */

import { NextRequest, NextResponse } from 'next/server';
import { isDynamicMode, getExternalRepos, addExternalRepo } from '@/lib/data';
import { validateRepoUrl, syncExternalRepo } from '@/lib/services/github';

export const runtime = 'nodejs';

export async function GET() {
  if (!isDynamicMode) {
    return NextResponse.json(
      { error: 'This endpoint is only available in dynamic mode' },
      { status: 400 }
    );
  }

  try {
    const repos = await getExternalRepos();
    return NextResponse.json({ data: repos });
  } catch (error) {
    console.error('Failed to get repos:', error);
    return NextResponse.json(
      { error: 'Failed to get repos' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  if (!isDynamicMode) {
    return NextResponse.json(
      { error: 'This endpoint is only available in dynamic mode' },
      { status: 400 }
    );
  }

  try {
    const body = await request.json();
    const { repoUrl, submittedBy } = body as { repoUrl: string; submittedBy?: string };

    if (!repoUrl) {
      return NextResponse.json(
        { error: 'repoUrl is required' },
        { status: 400 }
      );
    }

    // Validate the repo URL
    const validation = await validateRepoUrl(repoUrl);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error, repoName: validation.repoName },
        { status: 400 }
      );
    }

    // Add the repo
    const repo = await addExternalRepo(repoUrl, submittedBy);
    if (!repo) {
      return NextResponse.json(
        { error: 'Failed to add repo' },
        { status: 500 }
      );
    }

    // Start syncing in the background
    syncExternalRepo(repo.id).catch(error => {
      console.error(`Background sync failed for repo ${repo.id}:`, error);
    });

    return NextResponse.json({
      data: repo,
      message: `Found ${validation.skillCount} skills. Syncing in background...`,
    });
  } catch (error) {
    console.error('Failed to add repo:', error);
    return NextResponse.json(
      { error: 'Failed to add repo' },
      { status: 500 }
    );
  }
}
