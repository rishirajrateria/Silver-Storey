import { describe, it, expect } from 'vitest';
import { countryLabel, regionLabel } from '@/lib/analytics/regions';
import { sourceName } from '@/lib/analytics/sources';
import {
  classifySource,
  detectDevice,
  isBot,
  normalisePath,
  referrerHost,
} from '@/lib/analytics/classify';
import {
  bucketKey,
  bucketKeys,
  resolveRange,
  parseRangeKey,
  percentChange,
} from '@/lib/analytics/range';
import { visitorHash } from '@/lib/analytics/visitor';
import {
  axisTicks,
  formatCompact,
  niceMax,
} from '@/components/admin/charts/format';

describe('bot detection', () => {
  it('rejects crawlers, AI bots and tooling', () => {
    for (const ua of [
      'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
      'GPTBot/1.0',
      'ClaudeBot/1.0',
      'curl/8.4.0',
      'python-requests/2.31',
      'facebookexternalhit/1.1',
      'Mozilla/5.0 ... HeadlessChrome/120',
    ]) {
      expect(isBot(ua), ua).toBe(true);
    }
  });

  it('accepts real browsers', () => {
    expect(
      isBot(
        'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0) AppleWebKit/605.1.15 Safari/604.1',
      ),
    ).toBe(false);
    expect(
      isBot(
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0 Safari/537.36',
      ),
    ).toBe(false);
  });

  it('treats a missing user agent as a bot', () => {
    expect(isBot(undefined)).toBe(true);
    expect(isBot('')).toBe(true);
  });
});

describe('device detection', () => {
  it('classifies phones, tablets and desktops', () => {
    expect(
      detectDevice('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0) Mobile/15E148'),
    ).toBe('mobile');
    expect(
      detectDevice('Mozilla/5.0 (Linux; Android 13; SM-S918B) Mobile Safari'),
    ).toBe('mobile');
    expect(detectDevice('Mozilla/5.0 (iPad; CPU OS 17_0) Safari')).toBe(
      'tablet',
    );
    expect(
      detectDevice('Mozilla/5.0 (Linux; Android 13; SM-X710) Safari'),
    ).toBe('tablet');
    expect(
      detectDevice('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120'),
    ).toBe('desktop');
  });
});

describe('traffic source classification', () => {
  it('identifies search, social, referral and direct', () => {
    expect(
      classifySource('https://www.google.com/search?q=x', 'silverstorey.com'),
    ).toBe('organic');
    expect(classifySource('https://duckduckgo.com/', 'silverstorey.com')).toBe(
      'organic',
    );
    expect(
      classifySource('https://www.instagram.com/p/1', 'silverstorey.com'),
    ).toBe('social');
    expect(classifySource('https://t.co/abc', 'silverstorey.com')).toBe(
      'social',
    );
    expect(classifySource('https://houzz.in/ideas', 'silverstorey.com')).toBe(
      'referral',
    );
    expect(classifySource(null, 'silverstorey.com')).toBe('direct');
  });

  it('treats our own domain as internal navigation', () => {
    expect(
      classifySource('https://www.silverstorey.com/blog', 'silverstorey.com'),
    ).toBe('internal');
    expect(
      classifySource('https://silverstorey.com/blog', 'www.silverstorey.com'),
    ).toBe('internal');
  });

  it('stores only the hostname, never the full referring URL', () => {
    expect(referrerHost('https://www.google.com/search?q=secret+query')).toBe(
      'google.com',
    );
    expect(referrerHost('not a url')).toBeNull();
  });
});

describe('path normalisation', () => {
  it('strips query strings, fragments and trailing slashes', () => {
    expect(normalisePath('/blog/post?utm_source=x')).toBe('/blog/post');
    expect(normalisePath('/services/#pricing')).toBe('/services');
    expect(normalisePath('/')).toBe('/');
  });

  it('ignores assets, API and internal routes', () => {
    for (const p of [
      '/_next/static/x.js',
      '/api/track',
      '/favicon.ico',
      '/sitemap/0.xml',
      '/uploads/a.webp',
    ]) {
      expect(normalisePath(p), p).toBeNull();
    }
  });

  it('rejects malformed and oversized paths', () => {
    expect(normalisePath('https://evil.com/x')).toBeNull();
    expect(normalisePath('')).toBeNull();
    expect(normalisePath('/' + 'a'.repeat(600))).toBeNull();
  });
});

describe('visitor hashing', () => {
  const ip = '203.0.113.9';
  const ua = 'Mozilla/5.0 Chrome/120';

  it('is stable for the same visitor within a day', () => {
    const day = new Date('2026-09-18T10:00:00Z');
    expect(visitorHash(ip, ua, day)).toBe(
      visitorHash(ip, ua, new Date('2026-09-18T23:59:00Z')),
    );
  });

  it('changes the next day, so visitors cannot be tracked across days', () => {
    expect(visitorHash(ip, ua, new Date('2026-09-18T10:00:00Z'))).not.toBe(
      visitorHash(ip, ua, new Date('2026-09-19T10:00:00Z')),
    );
  });

  it('separates different visitors and never reveals the inputs', () => {
    const day = new Date('2026-09-18T10:00:00Z');
    const hash = visitorHash(ip, ua, day);
    expect(hash).not.toBe(visitorHash('198.51.100.4', ua, day));
    expect(hash).toHaveLength(32);
    expect(hash).not.toContain(ip);
  });
});

describe('date ranges', () => {
  // 23 Dec 2026, 10:30 in Kolkata (a Wednesday) = 05:00 UTC.
  const now = new Date('2026-12-23T05:00:00Z');
  const r = (range: string, from?: string, to?: string) =>
    resolveRange({ range, from, to }, now);

  it('accepts the supported keys and keeps old links working', () => {
    expect(parseRangeKey('7')).toBe('7d');
    expect(parseRangeKey('90')).toBe('90d');
    expect(parseRangeKey('this-month')).toBe('this-month');
    expect(parseRangeKey('custom')).toBe('custom');
    expect(parseRangeKey('999')).toBe('30d');
    expect(parseRangeKey(undefined)).toBe('30d');
  });

  it('draws today and yesterday on Kolkata days, in hours', () => {
    const today = r('today');
    expect([today.fromDate, today.toDate]).toEqual([
      '2026-12-23',
      '2026-12-23',
    ]);
    expect(today.from.toISOString()).toBe('2026-12-22T18:30:00.000Z');
    expect(today.granularity).toBe('hour');
    expect(bucketKeys(today)).toHaveLength(11); // 00:00 to 10:00
    expect(today.previousTo.getTime()).toBe(now.getTime() - 86_400_000);
    const y = r('yesterday');
    expect([y.fromDate, y.toDate]).toEqual(['2026-12-22', '2026-12-22']);
    expect(bucketKeys(y)).toHaveLength(24);
    expect(y.previousFrom.toISOString()).toBe('2026-12-20T18:30:00.000Z');
  });

  it('builds rolling windows with an equally long previous window', () => {
    const p = r('7d');
    expect(bucketKeys(p)).toHaveLength(7);
    expect(p.fromDate).toBe('2026-12-17');
    expect(p.previousTo.getTime()).toBe(p.from.getTime() - 1);
    expect(p.previousTo.getTime() - p.previousFrom.getTime()).toBe(
      p.to.getTime() - p.from.getTime(),
    );
    expect(r('90d').days).toBe(90);
  });

  it('starts weeks on Monday and compares with the same days last week', () => {
    const w = r('this-week');
    expect(w.fromDate).toBe('2026-12-21');
    expect(w.previousFrom.toISOString().slice(0, 10)).toBe('2026-12-13'); // Mon 14 Dec IST
    const lw = r('last-week');
    expect([lw.fromDate, lw.toDate]).toEqual(['2026-12-14', '2026-12-20']);
    expect(lw.days).toBe(7);
  });

  it('handles calendar months and years, including the January rollover', () => {
    const m = r('this-month');
    expect(m.fromDate).toBe('2026-12-01');
    expect(m.dates).toBe('1 Dec – 23 Dec 2026');
    const lm = r('last-month');
    expect([lm.fromDate, lm.toDate]).toEqual(['2026-11-01', '2026-11-30']);
    expect(istDateOf(lm.previousFrom)).toBe('2026-10-01');
    expect(istDateOf(lm.previousTo)).toBe('2026-10-31');
    const jan = resolveRange(
      { range: 'last-month' },
      new Date('2027-01-05T06:00:00Z'),
    );
    expect([jan.fromDate, jan.toDate]).toEqual(['2026-12-01', '2026-12-31']);
    const ly = r('last-year');
    expect([ly.fromDate, ly.toDate]).toEqual(['2025-01-01', '2025-12-31']);
    expect(r('this-year').fromDate).toBe('2026-01-01');
  });

  it('caps the comparison for a running month at the same elapsed days', () => {
    // 31 March: last month (February) is shorter and must not overlap March.
    const m = resolveRange(
      { range: 'this-month' },
      new Date('2026-03-31T06:00:00Z'),
    );
    expect(m.previousTo.getTime()).toBeLessThan(m.from.getTime());
    expect(istDateOf(m.previousFrom)).toBe('2026-02-01');
  });

  it('validates custom dates, orders them and stops at today', () => {
    const c = r('custom', '2026-12-01', '2026-12-10');
    expect(c.key).toBe('custom');
    expect([c.fromDate, c.toDate]).toEqual(['2026-12-01', '2026-12-10']);
    expect(c.days).toBe(10);
    expect(c.dates).toBe('1 Dec – 10 Dec 2026');
    expect(c.comparison).toBe('vs previous 10 days');
    const swapped = r('custom', '2026-12-10', '2026-12-01');
    expect(swapped.fromDate).toBe('2026-12-01');
    const future = r('custom', '2026-12-20', '2027-02-01');
    expect(future.toDate).toBe('2026-12-23');
    expect(r('custom', '2026-02-31', '2026-03-05').key).toBe('30d');
    expect(r('custom', 'nonsense', '').key).toBe('30d');
    const one = r('custom', '2026-12-05', '2026-12-05');
    expect(one.granularity).toBe('hour');
    expect(bucketKeys(one)).toHaveLength(24);
  });

  it('buckets visits by Kolkata day and hour', () => {
    // 20:00 UTC on 22 Dec is 01:30 on 23 Dec in Kolkata.
    const late = new Date('2026-12-22T20:00:00Z');
    expect(bucketKey(late, 'day')).toBe('2026-12-23');
    expect(bucketKey(late, 'hour')).toBe('2026-12-23T01');
  });

  it('handles percentage change including the zero baseline', () => {
    expect(percentChange(150, 100)).toBe(50);
    expect(percentChange(50, 100)).toBe(-50);
    expect(percentChange(0, 0)).toBe(0);
    expect(percentChange(10, 0)).toBeNull();
  });
});

/** India date of an instant, for the assertions above. */
function istDateOf(d: Date): string {
  return new Date(d.getTime() + 330 * 60_000).toISOString().slice(0, 10);
}

describe('axis helpers', () => {
  it('rounds the axis maximum to a clean value', () => {
    expect(niceMax(7)).toBe(10);
    expect(niceMax(23)).toBe(50);
    expect(niceMax(1400)).toBe(2000);
    expect(niceMax(0)).toBe(4);
  });

  it('produces evenly spaced ticks starting at zero', () => {
    expect(axisTicks(100)).toEqual([0, 25, 50, 75, 100]);
  });

  it('formats compact numbers', () => {
    expect(formatCompact(950)).toBe('950');
    expect(formatCompact(12500)).toMatch(/12\.5/);
  });
});

describe('region labels', () => {
  it('spells out Indian subdivision codes', () => {
    expect(regionLabel('WB', 'IN')).toBe('West Bengal');
    expect(regionLabel('mh', 'IN')).toBe('Maharashtra');
    expect(regionLabel('DH', 'IN')).toBe(
      'Dadra and Nagar Haveli and Daman and Diu',
    );
  });

  it('accepts the prefixed form edge networks sometimes send', () => {
    expect(regionLabel('IN-KA', null)).toBe('Karnataka');
  });

  it('does not claim a code is Indian when the country says otherwise', () => {
    // WB is West Bengal in India and Western Bahr el Ghazal in South Sudan.
    expect(regionLabel('WB', 'SS')).toBe('WB');
  });

  it('passes through codes it does not know, and handles missing values', () => {
    expect(regionLabel('DXB', 'AE')).toBe('DXB');
    expect(regionLabel(null)).toBe('—');
    expect(regionLabel('')).toBe('—');
  });
});

describe('country labels', () => {
  it('spells out ISO country codes', () => {
    expect(countryLabel('IN')).toBe('India');
    expect(countryLabel('ae')).toBe('United Arab Emirates');
  });

  it('leaves anything that is not a two-letter code alone', () => {
    expect(countryLabel('Nowhere')).toBe('Nowhere');
    expect(countryLabel(null)).toBe('—');
  });
});

describe('AI assistant traffic', () => {
  const self = 'silverstorey.com';

  it('counts the assistants as their own source, not as search or referral', () => {
    for (const url of [
      'https://chatgpt.com/',
      'https://chat.openai.com/',
      'https://claude.ai/',
      'https://perplexity.ai/search',
      'https://copilot.microsoft.com/',
      'https://grok.com/',
    ]) {
      expect(classifySource(url, self), url).toBe('ai');
    }
  });

  it('does not let Gemini be swallowed by the Google search pattern', () => {
    // gemini.google.com contains "google"; checked before SEARCH_ENGINES so
    // AI referrals are not reported as organic search.
    expect(classifySource('https://gemini.google.com/app', self)).toBe('ai');
    expect(classifySource('https://bard.google.com/', self)).toBe('ai');
    // Real Google search must still be organic.
    expect(classifySource('https://www.google.com/search?q=x', self)).toBe(
      'organic',
    );
    expect(classifySource('https://www.google.co.in/search?q=x', self)).toBe(
      'organic',
    );
  });
});

describe('source names', () => {
  it('names the sites people recognise', () => {
    expect(sourceName('google.com')).toBe('Google');
    expect(sourceName('chatgpt.com')).toBe('ChatGPT');
    expect(sourceName('claude.ai')).toBe('Claude');
    expect(sourceName('gemini.google.com')).toBe('Gemini');
    expect(sourceName('l.instagram.com')).toBe('Instagram');
    expect(sourceName('t.co')).toBe('X (Twitter)');
  });

  it('folds regional Google domains onto one name', () => {
    expect(sourceName('google.co.in')).toBe('Google');
    expect(sourceName('www.google.co.uk')).toBe('Google');
    expect(sourceName('news.google.com')).toBe('Google');
  });

  it('keeps unknown hosts, and calls a missing referrer Direct', () => {
    expect(sourceName('somearchitectblog.in')).toBe('somearchitectblog.in');
    expect(sourceName('www.example.com')).toBe('example.com');
    expect(sourceName(null)).toBe('Direct');
  });
});
