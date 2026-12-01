import { NextResponse } from 'next/server';
import { getPrisma } from '@/lib/db/prisma';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
    const sha = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? 'local';
    try {
        await getPrisma().$queryRaw`SELECT 1`;
        return NextResponse.json({ status: 'ok', sha, db: 'ok' });
    } catch (error) {
        console.error('health: baza niedostępna', error instanceof Error ? error.name : 'unknown');
        return NextResponse.json({ status: 'degraded', sha, db: 'error' }, { status: 503 });
    }
}