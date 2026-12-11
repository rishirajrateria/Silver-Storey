import 'server-only';
import type { NextRequest } from 'next/server';

/**
 * Shared protections for public write endpoints (contact, estimate,
 * lookbook). No CAPTCHA — a honeypot field, a per-IP rate limit and basic
 * validation stop the vast majority of automated spam without adding
 * friction for real visitors.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 6;
const hits = new Map<string, { count: number; resetAt: number }>();

export function clientIp(request: NextRequest): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}

/** Returns a reason string when the request should be rejected. */
export function checkFormRateLimit(ip: string): string | null {
  const now = Date.now();
  // The Map is per instance and would otherwise only ever grow.
  if (hits.size > 5000) {
    for (const [key, value] of hits) {
      if (now > value.resetAt) hits.delete(key);
    }
  }
  const entry = hits.get(ip);
  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return null;
  }
  entry.count += 1;
  if (entry.count > MAX_PER_WINDOW) {
    return 'Too many submissions from this connection. Please try again in a few minutes.';
  }
  return null;
}

/**
 * The honeypot is an input that real browsers leave empty (it is visually
 * hidden and excluded from autofill). Bots fill every field.
 */
export const HONEYPOT_FIELD = 'company_website';

export function isHoneypotTripped(body: Record<string, unknown>): boolean {
  const value = body[HONEYPOT_FIELD];
  return typeof value === 'string' && value.trim() !== '';
}

const PHONE_CHARS_RE = /^\+?[0-9 ()-]+$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Normalises a phone number to a dialable form, or returns null when it is not
 * plausible. Indian numbers (the default) become "+91XXXXXXXXXX"; a number
 * with another explicit country code is kept as "+<digits>" (8 to 15 digits).
 * Accepts the usual typing styles: "98300 12345", "098300-12345",
 * "+91 (98300) 12345", "919830012345".
 */
export function normalisePhone(raw: string): string | null {
  const input = raw.trim();
  if (!PHONE_CHARS_RE.test(input)) return null;
  const hasPlus = input.startsWith('+');
  let digits = input.replace(/\D/g, '');

  if (hasPlus && !digits.startsWith('91')) {
    return digits.length >= 8 && digits.length <= 15 ? `+${digits}` : null;
  }
  if (digits.startsWith('91') && digits.length === 12) digits = digits.slice(2);
  else if (digits.startsWith('0') && digits.length === 11)
    digits = digits.slice(1);

  // Ten digits, first digit 2-9 (mobiles start 6-9, landlines 2-8 once the
  // STD zero is dropped), and not one repeated digit such as 9999999999.
  if (!/^[2-9][0-9]{9}$/.test(digits)) return null;
  if (/^(\d)\1+$/.test(digits)) return null;
  return `+91${digits}`;
}

export function validPhone(phone: string): boolean {
  return normalisePhone(phone) !== null;
}

export function validEmail(email: string): boolean {
  return EMAIL_RE.test(email) && email.length <= 254;
}

/** Trims and caps a string field. */
export function clean(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

/** Contact-form notifications go here; defaults to the care@ address. */
export function contactRecipient(): string {
  return process.env.CONTACT_TO_EMAIL || 'care@silverstorey.com';
}

/** Same as clientIp() for server actions, which only have `headers()`. */
export function clientIpFromHeaders(h: Headers): string {
  return (
    h.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    h.get('x-real-ip') ||
    'unknown'
  );
}
