/**
 * Individual Skill Translation API
 *
 * POST /api/translate/[id] - Translate a specific skill
 */

import { NextRequest, NextResponse } from 'next/server';
import { isDynamicMode } from '@/lib/data';
import { translateSkill } from '@/lib/services/translate';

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

    const skill = await translateSkill(id);

    if (!skill) {
      return NextResponse.json({
        success: true,
        message: 'Skill already translated',
      });
    }

    return NextResponse.json({
      success: true,
      data: skill,
    });
  } catch (error) {
    console.error('Failed to translate skill:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to translate skill' },
      { status: 500 }
    );
  }
}
