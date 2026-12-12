import { describe, it, expect } from 'vitest';
import {
  DISTRICTS,
  DISTRICT_PLAN,
  districtPath,
} from '@/lib/locations/districts';
import type { DistrictData } from '@/lib/locations/districts';
import {
  districtLink,
  districtMetaDescription,
  districtMetaTitle,
  placesInDistrict,
} from '@/lib/locations/districts/content';
import { CITY_BY_SLUG, STATE_BY_SLUG } from '@/lib/locations';
import {
  bannedHits,
  inRange,
  wordCount,
  worstOverlap,
} from './helpers/content-checks';
import { districtBatches } from './helpers/batches';

const BATCHES = districtBatches<DistrictData>();

const PLAN_SLUGS = new Set(DISTRICT_PLAN.map((p) => p.slug));

function uniqueText(d: DistrictData): string {
  return [
    d.summary,
    d.housing,
    d.conditions,
    d.logistics,
    ...d.briefs,
    d.style,
    ...d.faqs.flatMap((f) => [f.question, f.answer]),
  ].join(' ');
}

describe('district plan coverage', () => {
  it('plan slugs are unique and every batch is a known file', () => {
    expect(PLAN_SLUGS.size).toBe(DISTRICT_PLAN.length);
    // 23 districts: Kolkata is served by the Kolkata city page, the rest by a page each.
    expect(DISTRICT_PLAN).toHaveLength(22);
    expect([...new Set(DISTRICT_PLAN.map((p) => p.batch))].sort()).toEqual(
      Object.keys(BATCHES).sort(),
    );
    for (const p of DISTRICT_PLAN)
      expect(BATCHES[p.batch], `${p.slug} → ${p.batch}`).toBeDefined();
  });

  it('every planned slug has exactly one entry in the batch file the plan names', () => {
    for (const p of DISTRICT_PLAN) {
      const hits = BATCHES[p.batch].filter((d) => d.slug === p.slug);
      expect(hits.length, `${p.slug} in ${p.batch}`).toBe(1);
      expect(hits[0].name, p.slug).toBe(p.name);
    }
  });

  it('has no entry outside the plan, and no duplicate slug', () => {
    const slugs = DISTRICTS.map((d) => d.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const [batch, entries] of Object.entries(BATCHES))
      for (const d of entries) {
        expect(PLAN_SLUGS.has(d.slug), `${d.slug} is not planned`).toBe(true);
        const planned = DISTRICT_PLAN.find((p) => p.slug === d.slug);
        expect(planned?.batch, `${d.slug} is in the wrong file`).toBe(batch);
      }
  });

  it('planned districts are real West Bengal districts', () => {
    const wb = STATE_BY_SLUG['west-bengal'].districts;
    for (const p of DISTRICT_PLAN)
      expect(wb, `${p.name} is not a West Bengal district`).toContain(p.name);
  });
});

describe('district entries', () => {
  it('have every field and respect the word ranges', () => {
    for (const d of DISTRICTS) {
      const id = d.slug;
      expect(
        d.headquarters.trim().length,
        `${id} headquarters`,
      ).toBeGreaterThan(2);
      expect(d.towns.length, `${id} towns`).toBeGreaterThanOrEqual(3);
      expect(d.towns.length, `${id} towns`).toBeLessThanOrEqual(9);
      expect(inRange(wordCount(d.summary), 30, 50), `${id} summary`).toBe(true);
      expect(inRange(wordCount(d.housing), 50, 90), `${id} housing`).toBe(true);
      expect(inRange(wordCount(d.conditions), 45, 80), `${id} conditions`).toBe(
        true,
      );
      expect(inRange(wordCount(d.logistics), 40, 70), `${id} logistics`).toBe(
        true,
      );
      expect(d.briefs.length, `${id} briefs`).toBeGreaterThanOrEqual(3);
      expect(d.briefs.length, `${id} briefs`).toBeLessThanOrEqual(5);
      for (const b of d.briefs)
        expect(inRange(wordCount(b), 12, 30), `${id} brief: ${b}`).toBe(true);
      expect(inRange(wordCount(d.style), 30, 55), `${id} style`).toBe(true);
      expect(d.landmarks.length, `${id} landmarks`).toBeGreaterThanOrEqual(1);
      expect(d.landmarks.length, `${id} landmarks`).toBeLessThanOrEqual(4);
    }
  });

  it('have exactly 3 FAQs with answers of 30 to 80 words', () => {
    for (const d of DISTRICTS) {
      expect(d.faqs.length, d.slug).toBe(3);
      for (const f of d.faqs) {
        expect(
          f.question.trim().endsWith('?'),
          `${d.slug}: ${f.question}`,
        ).toBe(true);
        const c = wordCount(f.answer);
        expect(c >= 30 && c <= 80, `${d.slug} answer is ${c} words`).toBe(true);
      }
      expect(new Set(d.faqs.map((f) => f.question)).size, d.slug).toBe(3);
    }
  });

  it('nearbyCities resolve to existing city pages', () => {
    for (const d of DISTRICTS) {
      expect(
        d.nearbyCities.length,
        `${d.slug} nearbyCities`,
      ).toBeGreaterThanOrEqual(2);
      expect(
        d.nearbyCities.length,
        `${d.slug} nearbyCities`,
      ).toBeLessThanOrEqual(4);
      for (const s of d.nearbyCities)
        expect(CITY_BY_SLUG[s], `${d.slug} → ${s}`).toBeDefined();
    }
  });

  it('keep geo inside West Bengal', () => {
    for (const d of DISTRICTS) {
      if (!d.geo) continue;
      expect(d.geo.lat, `${d.slug} lat`).toBeGreaterThan(21.4);
      expect(d.geo.lat, `${d.slug} lat`).toBeLessThan(27.3);
      expect(d.geo.lng, `${d.slug} lng`).toBeGreaterThan(85.7);
      expect(d.geo.lng, `${d.slug} lng`).toBeLessThan(89.9);
    }
  });

  it('use no banned superlatives and no rupee figures', () => {
    for (const d of DISTRICTS) {
      const all = JSON.stringify(d);
      expect(bannedHits(all), d.slug).toEqual([]);
      expect(all.includes('₹'), `${d.slug} has a rupee sign`).toBe(false);
      expect(/\bRs\.?\s?\d/.test(all), `${d.slug} has Rs figure`).toBe(false);
    }
  });

  it('do not read alike: under 8% shared 6-word sequences between any pair', () => {
    const worst = worstOverlap(
      DISTRICTS.map((d) => ({ id: d.slug, text: uniqueText(d) })),
    );
    expect(
      worst.score,
      `${worst.a} and ${worst.b} overlap ${(worst.score * 100).toFixed(1)}%`,
    ).toBeLessThanOrEqual(0.08);
  });
});

describe('district page helpers', () => {
  const sample = { slug: 'sample', name: 'Sample' } as DistrictData;

  it('build the path under /districts/', () => {
    expect(districtPath(sample)).toBe(
      '/interior-designers/west-bengal/districts/sample',
    );
  });

  it('compose the description from a lead, the summary and a fixed tail', () => {
    const d = {
      ...sample,
      summary: 'Sample is a quiet district on the river plain.',
    };
    const text = districtMetaDescription(d);
    expect(text).toMatch(/^Interior designers in Sample/);
    expect(text).toContain('Sample is a quiet district on the river plain.');
    expect(text.length).toBeGreaterThanOrEqual(120);
    expect(text.length).toBeLessThanOrEqual(155);
    expect(districtMetaTitle(d)).toBe(
      `Interior Designers in ${d.name} District | Silver Storey`,
    );
  });

  it('link every West Bengal district to a page', () => {
    const wb = STATE_BY_SLUG['west-bengal'].districts;
    expect(wb).toHaveLength(23);
    // Kolkata district has no page of its own: the Kolkata city page serves it.
    const kolkata = districtLink('west-bengal', 'Kolkata');
    expect(kolkata?.kind).toBe('city');
    expect(kolkata?.path).toBe('/interior-designers/west-bengal/kolkata');
    for (const name of wb.filter((n) => n !== 'Kolkata')) {
      const link = districtLink('west-bengal', name);
      expect(link?.kind, name).toBe('district');
    }
    for (const d of DISTRICTS)
      expect(districtLink('west-bengal', d.name)?.path).toBe(districtPath(d));
    expect(districtLink('west-bengal', 'Nowhere')).toBeUndefined();
  });

  it('lists the town and city pages whose district is this one', () => {
    for (const d of DISTRICTS) {
      for (const c of placesInDistrict(d)) expect(c.district).toBe(d.name);
    }
    const howrah = DISTRICTS.find((d) => d.slug === 'howrah');
    if (howrah)
      expect(placesInDistrict(howrah).map((c) => c.slug)).toContain('howrah');
  });
});
