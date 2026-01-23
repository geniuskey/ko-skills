/**
 * Repo Sync API
 *
 * POST /api/repos/[id]/sync - Trigger sync for a repo
 */

import { NextRequest, NextResponse } from 'next/server';
import { isDynamicMode } from '@/lib/data';
import { syncExternalRepo } from '@/lib/services/github';

export const runtime = 'nodejs';

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isDynamicMode) {
    return NextResponse.json(
      { error: 'This endpoint is only available in dynamic mode' },
      { status: 400 }
    );
  }

  try {
    const { id } = await params;
    const repoId = parseInt(id, 10);
    if (isNaN(repoId)) {
      return NextResponse.json({ error: 'Invalid repo ID' }, { status: 400 });
    }

    const result = await syncExternalRepo(repoId);

    return NextResponse.json({
      success: result.success,
      skillsAdded: result.skillsAdded,
      skillsUpdated: result.skillsUpdated,
      errors: result.errors,
    });
  } catch (error) {
    console.error('Failed to sync repo:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to sync repo' },
      { status: 500 }
    );
  }
}
