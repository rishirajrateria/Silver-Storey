import { describe, it, expect } from 'vitest';
import {
  KOLKATA_SERVICE_CONTENT,
  KOLKATA_SERVICE_BY_SLUG,
} from '@/lib/services/kolkata';
import type { KolkataServiceContent } from '@/lib/services/kolkata';
import { SERVICES, getService, serviceKolkataPath } from '@/lib/services';
import { kolkataServiceFaqs } from '@/lib/services/kolkata-page';
import { NEIGHBOURHOOD_BY_SLUG } from '@/lib/locations/neighbourhoods';
import {
  bannedHits,
  inRange,
  wordCount,
  worstOverlap,
} from './helpers/content-checks';
import { kolkataServiceBatches } from './helpers/batches';

const BATCHES = kolkataServiceBatches<KolkataServiceContent>();

describe('Kolkata service content', () => {
  it('has one entry per service, 21 in all, and every slug exists', () => {
    expect(SERVICES).toHaveLength(21);
    expect(KOLKATA_SERVICE_CONTENT.map((c) => c.slug).sort()).toEqual(
      SERVICES.map((s) => s.slug).sort(),
    );
    for (const c of KOLKATA_SERVICE_CONTENT)
      expect(getService(c.slug), c.slug).toBeDefined();
    expect(Object.keys(KOLKATA_SERVICE_BY_SLUG)).toHaveLength(SERVICES.length);
  });

  it('keeps each entry in the file that exports it', () => {
    const fromFiles = Object.values(BATCHES).flat();
    expect(fromFiles.map((c) => c.slug).sort()).toEqual(
      KOLKATA_SERVICE_CONTENT.map((c) => c.slug).sort(),
    );
  });

  it('every service has a Kolkata page for the static params', () => {
    for (const s of SERVICES) {
      expect(s.cityPages, s.slug).toBe(true);
      expect(serviceKolkataPath(s)).toBe(`/services/${s.slug}/kolkata`);
    }
  });

  it('respect the word ranges', () => {
    for (const c of KOLKATA_SERVICE_CONTENT) {
      const id = c.slug;
      expect(inRange(wordCount(c.summary), 40, 60), `${id} summary`).toBe(true);
      expect(
        inRange(wordCount(c.whyKolkata), 70, 110),
        `${id} whyKolkata`,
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

  it('has five FAQs each and neighbourhood links that exist', () => {
    for (const c of KOLKATA_SERVICE_CONTENT) {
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
      for (const s of c.neighbourhoods)
        expect(NEIGHBOURHOOD_BY_SLUG[s], `${c.slug} → ${s}`).toBeDefined();
    }
  });

  it('uses no banned claims and states only rupee figures found in the service data', () => {
    for (const c of KOLKATA_SERVICE_CONTENT) {
      const all = JSON.stringify(c);
      expect(bannedHits(all), c.slug).toEqual([]);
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

  it('do not read alike', () => {
    const worst = worstOverlap(
      KOLKATA_SERVICE_CONTENT.map((c) => ({
        id: c.slug,
        text: [c.summary, c.whyKolkata, ...c.briefs, c.specification].join(' '),
      })),
    );
    expect(
      worst.score,
      `${worst.a} and ${worst.b} overlap ${(worst.score * 100).toFixed(1)}%`,
    ).toBeLessThanOrEqual(0.08);
  });
});

describe('Kolkata service page FAQs', () => {
  const content = {
    slug: 'x',
    faqs: [
      {
        question: 'How long does a modular kitchen take in Kolkata?',
        answer: 'a',
      },
    ],
  } as unknown as KolkataServiceContent;

  it('keeps the Kolkata questions first and adds only timeline or warranty questions that are new', () => {
    const service = {
      faqs: [
        { question: 'How long does a modular kitchen take?', answer: 'dup' },
        { question: 'How much does it cost in India?', answer: 'india' },
        { question: 'Which hardware do you use?', answer: 'hw' },
        { question: 'What does the warranty cover?', answer: 'war' },
        {
          question: 'How long does installation take on site?',
          answer: 'time',
        },
      ],
    } as never;
    const faqs = kolkataServiceFaqs(service, content);
    expect(faqs[0].answer).toBe('a');
    // The near-duplicate and the India-wide question are dropped, and the
    // unrelated hardware question stays on the generic page.
    expect(faqs.map((f) => f.answer)).toEqual(['a', 'time', 'war']);
  });

  it('adds at most two generic questions to the five Kolkata ones', () => {
    for (const s of SERVICES) {
      const c = KOLKATA_SERVICE_BY_SLUG[s.slug];
      const faqs = kolkataServiceFaqs(s, c);
      expect(faqs.length, s.slug).toBeLessThanOrEqual(c.faqs.length + 2);
      expect(faqs.slice(0, c.faqs.length), s.slug).toEqual(c.faqs);
    }
  });
});
