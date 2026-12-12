import { describe, it, expect } from 'vitest';
import { WB_CORE_PROFILES } from '@/lib/locations/cities/profiles';
import { WB_CITIES } from '@/lib/locations/cities/west-bengal';
import { CITY_BY_SLUG, STATE_BY_SLUG } from '@/lib/locations';
import {
  bannedHits,
  inRange,
  wordCount,
  worstOverlap,
} from './helpers/content-checks';

const CORE_SLUGS = [
  'kolkata',
  'howrah',
  'barrackpore',
  'haldia',
  'kharagpur',
  'siliguri',
  'darjeeling',
  'durgapur',
  'asansol',
  'bardhaman',
  'jalpaiguri',
];

describe('West Bengal city set', () => {
  it('is the eleven cities, all in West Bengal, merged with their profile', () => {
    expect(WB_CITIES.map((c) => c.slug).sort()).toEqual([...CORE_SLUGS].sort());
    for (const c of WB_CITIES) {
      expect(c.state).toBe('west-bengal');
      expect(c.priceIndex, c.slug).toBe(1);
      expect(c.profile, `${c.slug} profile`).toBe(WB_CORE_PROFILES[c.slug]);
      expect(
        STATE_BY_SLUG['west-bengal'].districts,
        `${c.slug} district`,
      ).toContain(c.district);
    }
    expect(CITY_BY_SLUG.kolkata.tier).toBe(1);
  });
});

describe('core city profiles', () => {
  it('has one profile for each of the eleven cities and nothing else', () => {
    expect(Object.keys(WB_CORE_PROFILES).sort()).toEqual(
      [...CORE_SLUGS].sort(),
    );
  });

  it('respect the word ranges and have four FAQs', () => {
    for (const [slug, p] of Object.entries(WB_CORE_PROFILES)) {
      expect(inRange(wordCount(p.summary), 30, 50), `${slug} summary`).toBe(
        true,
      );
      expect(inRange(wordCount(p.housing), 50, 90), `${slug} housing`).toBe(
        true,
      );
      expect(
        inRange(wordCount(p.conditions), 45, 80),
        `${slug} conditions`,
      ).toBe(true);
      expect(inRange(wordCount(p.logistics), 40, 70), `${slug} logistics`).toBe(
        true,
      );
      expect(p.briefs.length, `${slug} briefs`).toBeGreaterThanOrEqual(3);
      expect(p.briefs.length, `${slug} briefs`).toBeLessThanOrEqual(5);
      expect(inRange(wordCount(p.style), 30, 55), `${slug} style`).toBe(true);
      expect(p.landmarks.length, `${slug} landmarks`).toBeGreaterThanOrEqual(0);
      expect(p.localities.length, `${slug} localities`).toBeGreaterThanOrEqual(
        3,
      );
      expect(p.faqs.length, `${slug} faqs`).toBe(4);
      for (const f of p.faqs) {
        expect(f.question.trim().endsWith('?'), `${slug}: ${f.question}`).toBe(
          true,
        );
        const c = wordCount(f.answer);
        expect(c >= 30 && c <= 80, `${slug} answer is ${c} words`).toBe(true);
      }
    }
  });

  it('use no banned superlatives and no rupee figures', () => {
    for (const [slug, p] of Object.entries(WB_CORE_PROFILES)) {
      const all = JSON.stringify(p);
      expect(bannedHits(all), slug).toEqual([]);
      expect(all.includes('₹'), `${slug} has a rupee sign`).toBe(false);
    }
  });

  it('do not read alike', () => {
    const worst = worstOverlap(
      Object.entries(WB_CORE_PROFILES).map(([slug, p]) => ({
        id: slug,
        text: [
          p.summary,
          p.housing,
          p.conditions,
          p.logistics,
          ...p.briefs,
        ].join(' '),
      })),
    );
    expect(
      worst.score,
      `${worst.a} and ${worst.b} overlap ${(worst.score * 100).toFixed(1)}%`,
    ).toBeLessThanOrEqual(0.08);
  });
});
