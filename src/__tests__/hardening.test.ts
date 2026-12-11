import { describe, expect, it } from 'vitest';
import { normalisePhone, validPhone } from '@/lib/auth/form-guard';
import { normalisePath, referrerHost } from '@/lib/analytics/classify';
import { isThrottled } from '@/lib/analytics/throttle';
import { sizeProblem } from '@/lib/storage/limits';

describe('normalisePhone', () => {
  it('normalises common Indian typing styles', () => {
    expect(normalisePhone('98300 12345')).toBe('+919830012345');
    expect(normalisePhone('+91 98300-12345')).toBe('+919830012345');
    expect(normalisePhone('09830012345')).toBe('+919830012345');
    expect(normalisePhone('919830012345')).toBe('+919830012345');
  });
  it('keeps other explicit country codes', () => {
    expect(normalisePhone('+44 20 7946 0958')).toBe('+442079460958');
  });
  it('rejects junk', () => {
    expect(validPhone('1234567')).toBe(false);
    expect(validPhone('9999999999')).toBe(false);
    expect(validPhone('abc')).toBe(false);
    expect(validPhone('12345')).toBe(false);
  });
});

describe('track input validation', () => {
  it('rejects paths with unsafe characters', () => {
    expect(normalisePath('/blog/post')).toBe('/blog/post');
    expect(normalisePath('/a b')).toBeNull();
    expect(normalisePath('/<script>')).toBeNull();
  });
  it('caps referrer host length', () => {
    expect(referrerHost('https://www.google.com/search')).toBe('google.com');
    expect(referrerHost(`https://${'a'.repeat(300)}.com/`)).toBeNull();
    expect(referrerHost('https://x.com/' + 'a'.repeat(3000))).toBeNull();
  });
  it('throttles a noisy IP but not a quiet one', () => {
    const now = Date.now();
    let blocked = false;
    for (let i = 0; i < 200; i++) blocked = isThrottled('1.1.1.1', now);
    expect(blocked).toBe(true);
    expect(isThrottled('2.2.2.2', now)).toBe(false);
  });
});

describe('upload size limit', () => {
  it('flags files over 4 MB with a readable message', () => {
    expect(sizeProblem({ size: 3 * 1024 * 1024 }, 'file')).toBeNull();
    expect(
      sizeProblem({ name: 'a.pdf', size: 6 * 1024 * 1024 }, 'file'),
    ).toMatch(/too large/);
  });
});
