// GET /api/health — for Nginx upstream health checks and monitoring
export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { db }           from '@/lib/db';

export async function GET() {
  try {
    await db.$queryRaw`SELECT 1`;
    return NextResponse.json({ status: 'ok', db: 'ok', ts: Date.now() });
  } catch {
    return NextResponse.json({ status: 'error', db: 'unreachable' }, { status: 503 });
  }
}
