/**
 * Individual Repo API
 *
 * DELETE /api/repos/[id] - Remove an external repo
 * POST   /api/repos/[id]/sync - Trigger sync for a repo
 */

import { NextRequest, NextResponse } from 'next/server';
import { isDynamicMode, removeExternalRepo } from '@/lib/data';

export const runtime = 'nodejs';

export async function DELETE(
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

    const success = await removeExternalRepo(repoId);
    if (!success) {
      return NextResponse.json({ error: 'Repo not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to delete repo:', error);
    return NextResponse.json(
      { error: 'Failed to delete repo' },
      { status: 500 }
    );
  }
}
