import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { getStoredSettings, saveStoredSettings } from '@/lib/admin-store';
import { runDailyResearch } from '@/scripts/daily-news-research.mjs';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json().catch(() => ({}));
    const settings = getStoredSettings();
    const targetPerLang = Number(body.targetPerLang) || settings.dailyTargetPerLang || 5;
    const result = await runDailyResearch({
      targetPerLang,
      maxTotal: targetPerLang * 2,
    });
    saveStoredSettings({ lastSyncedAt: new Date().toISOString() });
    return NextResponse.json({ ok: true, ranAt: new Date().toISOString(), ...result });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : 'Daily research failed' },
      { status: 500 }
    );
  }
}
