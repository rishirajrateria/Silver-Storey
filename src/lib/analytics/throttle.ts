import 'server-only';

/**
 * A light fixed-window throttle for the page-view beacon.
 *
 * The counters live in this process's memory. On Vercel each serverless
 * instance keeps its own Map and instances are recycled, so this is a speed
 * bump against a single noisy client hitting one warm instance, not a hard
 * global limit. The body-size cap and field validation in /api/track are what
 * bound the damage a determined attacker can do; a shared store (Upstash or
 * Vercel KV) would be needed for a true global limit.
 */

const WINDOW_MS = 60 * 1000;
const MAX_PER_WINDOW = 90;
const MAX_TRACKED_IPS = 5000;

const hits = new Map<string, { count: number; resetAt: number }>();

/** True when this IP has exceeded its allowance for the current window. */
export function isThrottled(ip: string, now = Date.now()): boolean {
  if (hits.size > MAX_TRACKED_IPS) {
    for (const [key, entry] of hits) {
      if (now > entry.resetAt) hits.delete(key);
    }
    // Still full of live entries: reset rather than grow forever.
    if (hits.size > MAX_TRACKED_IPS) hits.clear();
  }

  const entry = hits.get(ip);
  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}
