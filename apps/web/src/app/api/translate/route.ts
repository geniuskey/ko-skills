/**
 * Translation API
 *
 * GET  /api/translate - Get translation status
 * POST /api/translate - Translate pending skills
 */

import { NextRequest, NextResponse } from 'next/server';
import { isDynamicMode } from '@/lib/data';
import { getTranslationStatus, translateAllPending } from '@/lib/services/translate';

export const runtime = 'nodejs';

export async function GET() {
  if (!isDynamicMode) {
    return NextResponse.json(
      { error: 'This endpoint is only available in dynamic mode' },
      { status: 400 }
    );
  }

  try {
    const status = await getTranslationStatus();
    return NextResponse.json({ data: status });
  } catch (error) {
    console.error('Failed to get translation status:', error);
    return NextResponse.json(
      { error: 'Failed to get translation status' },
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
    const body = await request.json().catch(() => ({}));
    const { limit = 10, delayMs = 1000 } = body as { limit?: number; delayMs?: number };

    const result = await translateAllPending({ limit, delayMs });

    return NextResponse.json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error('Failed to translate:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to translate' },
      { status: 500 }
    );
  }
}
