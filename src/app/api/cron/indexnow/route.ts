import { NextResponse, type NextRequest } from 'next/server';
import sitemap, { generateSitemaps } from '@/app/sitemap';
import { submitToIndexNow } from '@/lib/seo/indexnow';

export const dynamic = 'force-dynamic';

/**
 * Weekly Vercel cron (vercel.json): submits the sitemap's URLs to IndexNow.
 * With CRON_SECRET set Vercel sends it as a bearer token; without one only
 * Vercel's cron user agent is accepted. The route takes no input and can only
 * ever announce our own public URLs, so that check is about noise, not secrets.
 */
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  const allowed = secret
    ? req.headers.get('authorization') === `Bearer ${secret}`
    : (req.headers.get('user-agent') ?? '').startsWith('vercel-cron');
  if (!allowed)
    return NextResponse.json({ message: 'Not authorised.' }, { status: 401 });

  const maps = await generateSitemaps();
  const entries = await Promise.all(
    maps.map((m) => sitemap({ id: Promise.resolve(String(m.id)) })),
  );
  const result = await submitToIndexNow(entries.flat().map((e) => e.url));
  console.log('[indexnow]', result);
  return NextResponse.json(result);
}
