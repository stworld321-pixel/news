import { NextResponse } from 'next/server';
import { runDailyResearch } from '@/scripts/daily-news-research.mjs';

export const dynamic = 'force-dynamic';
// Each article does an image fetch plus a Groq call; the default 10s ceiling
// is nowhere near enough. 60s is the Hobby-plan maximum.
export const maxDuration = 60;

export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization');
  const cronSecret = process.env.CRON_SECRET;

  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const result = await runDailyResearch({ targetPerLang: 5, maxTotal: 10 });
    return NextResponse.json({
      ok: true,
      ranAt: new Date().toISOString(),
      ...result,
    });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
