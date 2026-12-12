import { describe, it, expect } from 'vitest';
import {
  SILIGURI_SERVICE_CONTENT,
  SILIGURI_SERVICE_BY_SLUG,
} from '@/lib/services/siliguri';
import type { KolkataServiceContent } from '@/lib/services/kolkata';
import { KOLKATA_SERVICE_CONTENT } from '@/lib/services/kolkata';
import {
  SERVICES,
  SERVICE_CITY_SLUGS,
  getService,
  isServiceCity,
  serviceSiliguriPath,
} from '@/lib/services';
import { serviceCityContent } from '@/lib/services/city-content';
import {
  serviceCityFaqs,
  serviceCityHeading,
  serviceCityHeroFacts,
  serviceCityMetaDescription,
  serviceCityMetaTitle,
} from '@/lib/services/kolkata-page';
import { NEIGHBOURHOOD_BY_SLUG } from '@/lib/locations/neighbourhoods';
import {
  bannedHits,
  inRange,
  wordCount,
  worstOverlap,
} from './helpers/content-checks';
import { siliguriServiceBatches } from './helpers/batches';

const BATCHES = siliguriServiceBatches<KolkataServiceContent>();

describe('Siliguri service content', () => {
  it('has one entry per service, and every slug exists', () => {
    expect(SILIGURI_SERVICE_CONTENT.map((c) => c.slug).sort()).toEqual(
      SERVICES.map((s) => s.slug).sort(),
    );
    for (const c of SILIGURI_SERVICE_CONTENT)
      expect(getService(c.slug), c.slug).toBeDefined();
    expect(Object.keys(SILIGURI_SERVICE_BY_SLUG)).toHaveLength(SERVICES.length);
  });

  it('keeps each entry in the file that exports it', () => {
    const fromFiles = Object.values(BATCHES).flat();
    expect(fromFiles.map((c) => c.slug).sort()).toEqual(
      SILIGURI_SERVICE_CONTENT.map((c) => c.slug).sort(),
    );
  });

  it('respects the word ranges', () => {
    for (const c of SILIGURI_SERVICE_CONTENT) {
      const id = c.slug;
      expect(inRange(wordCount(c.summary), 40, 60), `${id} summary`).toBe(true);
      expect(
        inRange(wordCount(c.whyKolkata), 70, 110),
        `${id} why (whyKolkata field)`,
      ).toBe(true);
      expect(c.briefs.length, `${id} briefs`).toBeGreaterThanOrEqual(4);
      expect(c.briefs.length, `${id} briefs`).toBeLessThanOrEqual(6);
      for (const b of c.briefs)
        expect(inRange(wordCount(b), 14, 30), `${id} brief: ${b}`).toBe(true);
      expect(
        inRange(wordCount(c.specification), 70, 110),
        `${id} specification`,
      ).toBe(true);
      expect(
        inRange(wordCount(c.costDrivers), 40, 70),
        `${id} costDrivers`,
      ).toBe(true);
      expect(inRange(wordCount(c.where), 40, 70), `${id} where`).toBe(true);
    }
  });

  it('has five FAQs each and links only to Siliguri neighbourhoods that exist', () => {
    for (const c of SILIGURI_SERVICE_CONTENT) {
      expect(c.faqs.length, c.slug).toBe(5);
      for (const f of c.faqs) {
        expect(
          f.question.trim().endsWith('?'),
          `${c.slug}: ${f.question}`,
        ).toBe(true);
        const n = wordCount(f.answer);
        expect(n >= 36 && n <= 86, `${c.slug} answer is ${n} words`).toBe(true);
      }
      expect(c.neighbourhoods.length, c.slug).toBeGreaterThanOrEqual(4);
      expect(c.neighbourhoods.length, c.slug).toBeLessThanOrEqual(8);
      for (const s of c.neighbourhoods) {
        expect(NEIGHBOURHOOD_BY_SLUG[s], `${c.slug} → ${s}`).toBeDefined();
        expect(NEIGHBOURHOOD_BY_SLUG[s]?.city, `${c.slug} → ${s}`).toBe(
          'siliguri',
        );
      }
    }
  });

  it('uses no banned claims and states only rupee figures found in the service data', () => {
    for (const c of SILIGURI_SERVICE_CONTENT) {
      expect(bannedHits(JSON.stringify(c)), c.slug).toEqual([]);
      const service = JSON.stringify(SERVICES.find((s) => s.slug === c.slug));
      const own = JSON.stringify({ ...c, faqs: undefined });
      for (const m of own.matchAll(/₹\s?([\d,.]+)/g)) {
        const figure = m[1].replace(/[.,]+$/, '');
        expect(
          service.includes(figure),
          `${c.slug}: ₹${figure} is not in the service data`,
        ).toBe(true);
      }
    }
  });

  it('never claims a local office, showroom, stock or branch', () => {
    const claim =
      /\b(our|the|a) (siliguri|local) (office|showroom|branch|warehouse|store|stock|team|workshop|studio)\b|\bin[- ]house (siliguri|local)\b|\bwe have (an? )?(office|showroom|branch) in siliguri\b/i;
    for (const c of SILIGURI_SERVICE_CONTENT)
      expect(claim.test(JSON.stringify(c)), c.slug).toBe(false);
  });

  it('does not read alike, nor like the Kolkata entries', () => {
    const text = (c: KolkataServiceContent) =>
      [c.summary, c.whyKolkata, ...c.briefs, c.specification].join(' ');
    const worst = worstOverlap(
      SILIGURI_SERVICE_CONTENT.map((c) => ({ id: c.slug, text: text(c) })),
    );
    expect(
      worst.score,
      `${worst.a} and ${worst.b} overlap ${(worst.score * 100).toFixed(1)}%`,
    ).toBeLessThanOrEqual(0.08);
    const both = worstOverlap([
      ...SILIGURI_SERVICE_CONTENT.map((c) => ({
        id: `siliguri/${c.slug}`,
        text: text(c),
      })),
      ...KOLKATA_SERVICE_CONTENT.map((c) => ({
        id: `kolkata/${c.slug}`,
        text: text(c),
      })),
    ]);
    expect(
      both.score,
      `${both.a} and ${both.b} overlap ${(both.score * 100).toFixed(1)}%`,
    ).toBeLessThanOrEqual(0.08);
  });
});

describe('Siliguri service page metadata', () => {
  it('knows the two service cities and looks content up by city', () => {
    expect([...SERVICE_CITY_SLUGS]).toEqual(['kolkata', 'siliguri']);
    expect(isServiceCity('siliguri')).toBe(true);
    expect(isServiceCity('howrah')).toBe(false);
    for (const s of SERVICES) {
      expect(serviceSiliguriPath(s)).toBe(`/services/${s.slug}/siliguri`);
      expect(serviceCityContent('siliguri', s.slug)).toBe(
        SILIGURI_SERVICE_BY_SLUG[s.slug],
      );
      expect(serviceCityContent('howrah', s.slug)).toBeUndefined();
    }
  });

  it('starts every title with "<Service> in Siliguri" and keeps it to 62 characters', () => {
    for (const s of SERVICES) {
      const t = serviceCityMetaTitle(s, 'siliguri');
      expect(t.length, t).toBeLessThanOrEqual(62);
      expect(t.startsWith(serviceCityHeading(s, 'siliguri')), t).toBe(true);
      expect(t, s.slug).toContain(' in Siliguri');
      expect(t, s.slug).not.toContain('Kolkata');
    }
    expect(serviceCityHeading(getService('modular-kitchen'), 'siliguri')).toBe(
      'Modular Kitchen Design in Siliguri',
    );
    const titles = SERVICES.map((s) => serviceCityMetaTitle(s, 'siliguri'));
    expect(new Set(titles).size).toBe(titles.length);
  });

  it('writes 120-155 character descriptions that end on a sentence, name Siliguri and are unique', () => {
    const seen = new Set<string>();
    for (const s of SERVICES) {
      for (const city of ['kolkata', 'siliguri'] as const) {
        const d = serviceCityMetaDescription(s, city);
        expect(d.length, d).toBeGreaterThanOrEqual(120);
        expect(d.length, d).toBeLessThanOrEqual(155);
        expect(d.endsWith('.'), d).toBe(true);
        expect(d).not.toContain('…');
        expect(d, s.slug).toContain(
          city === 'kolkata' ? 'Kolkata' : 'Siliguri',
        );
        expect(/free 3d|itemised|45-day|warranty/i.test(d), d).toBe(true);
        expect(seen.has(d), d).toBe(false);
        seen.add(d);
      }
    }
  });

  it('labels the price as the Kolkata baseline in the Siliguri description and hero facts', () => {
    for (const s of SERVICES) {
      const facts = serviceCityHeroFacts(s, 'siliguri');
      expect(facts, s.slug).toMatch(/^From ₹/);
      expect(facts).toContain('Kolkata baseline');
      expect(facts).toContain('free 3D design');
      expect(serviceCityHeroFacts(s, 'kolkata')).not.toContain('baseline');
      expect(serviceCityMetaDescription(s, 'siliguri')).toContain(
        '(Kolkata baseline)',
      );
    }
  });

  it('adds at most two generic questions to the five Siliguri ones', () => {
    for (const s of SERVICES) {
      const c = SILIGURI_SERVICE_BY_SLUG[s.slug];
      const faqs = serviceCityFaqs(s, c);
      expect(faqs.length, s.slug).toBeLessThanOrEqual(c.faqs.length + 2);
      expect(faqs.slice(0, c.faqs.length), s.slug).toEqual(c.faqs);
    }
  });
});
