import { NextResponse, type NextRequest } from 'next/server';
import { prisma, isDatabaseConfigured } from '@/lib/db/client';
import {
  classifySource,
  detectDevice,
  isBot,
  normalisePath,
  referrerHost,
} from '@/lib/analytics/classify';
import { visitorHash } from '@/lib/analytics/visitor';
import { isThrottled } from '@/lib/analytics/throttle';
import { parseContactKind } from '@/lib/analytics/events';

/** The beacon sends a path and a referrer, a few hundred bytes at most. */
const MAX_BODY_BYTES = 4096;

export const runtime = 'nodejs';

/**
 * Edge city headers arrive percent-encoded. A malformed value would throw
 * inside decodeURIComponent and lose the whole page view, so it falls back to
 * the raw string.
 */
function decodeHeader(value: string | null): string | null {
  if (!value) return null;
  try {
    const decoded = decodeURIComponent(value).trim();
    return decoded || null;
  } catch {
    return value.trim() || null;
  }
}

/**
 * POST /api/track — records one page view, or one contact click.
 *
 * Always returns 204 so a tracking failure is invisible to visitors and can
 * never break a page. Bots are dropped before they reach the database.
 */
export async function POST(request: NextRequest) {
  const noContent = new NextResponse(null, { status: 204 });
  if (!isDatabaseConfigured) return noContent;

  try {
    const userAgent = request.headers.get('user-agent') ?? '';
    if (isBot(userAgent)) return noContent;

    // Refuse oversized bodies before reading them. Content-Length can be
    // absent or wrong, so the text is also measured after reading.
    const declared = Number(request.headers.get('content-length') ?? 0);
    if (declared > MAX_BODY_BYTES) return noContent;

    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown';
    if (isThrottled(ip)) return noContent;

    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return noContent;

    let body: { path?: unknown; referrer?: unknown; event?: unknown } = {};
    try {
      const parsed: unknown = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') body = parsed;
    } catch {
      return noContent;
    }

    const path = normalisePath(typeof body.path === 'string' ? body.path : '');
    if (!path) return noContent;

    // A contact click (WhatsApp, call, copied number) rather than a page view.
    if (body.event !== undefined) {
      const kind = parseContactKind(body.event);
      if (kind) {
        await prisma.contactClick.create({
          data: {
            kind,
            path,
            device: detectDevice(userAgent),
            visitorHash: visitorHash(ip, userAgent),
          },
        });
      }
      return noContent;
    }
    const rawReferrer =
      typeof body.referrer === 'string' ? body.referrer : undefined;

    const selfHost = request.headers.get('host');
    const source = classifySource(rawReferrer, selfHost);
    // Internal navigation still counts as a view, but keeps its original source
    // attribution rather than listing our own domain as a referrer.
    const referrer = source === 'internal' ? null : referrerHost(rawReferrer);

    await prisma.pageView.create({
      data: {
        path,
        referrer,
        source: source === 'internal' ? 'direct' : source,
        device: detectDevice(userAgent),
        country:
          request.headers.get('x-vercel-ip-country') ??
          request.headers.get('cf-ipcountry') ??
          null,
        region:
          request.headers.get('x-vercel-ip-country-region') ??
          request.headers.get('cf-region-code') ??
          null,
        // Vercel percent-encodes city names, so "New%20Delhi" would otherwise
        // be stored and displayed verbatim.
        city: decodeHeader(
          request.headers.get('x-vercel-ip-city') ??
            request.headers.get('cf-ipcity'),
        ),
        visitorHash: visitorHash(ip, userAgent),
      },
    });
  } catch (error) {
    console.error('[track] failed:', error);
  }

  return noContent;
}
