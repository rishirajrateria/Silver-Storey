import { describe, it, expect } from 'vitest';
import { TOWNS, TOWN_PLAN, townToCity } from '@/lib/locations/towns';
import type { TownData } from '@/lib/locations/towns';
import { NEIGHBOURHOODS } from '@/lib/locations/neighbourhoods';
import { DISTRICTS } from '@/lib/locations/districts';
import { WB_CORE_PROFILES } from '@/lib/locations/cities/profiles';
import { KOLKATA_SERVICE_CONTENT } from '@/lib/services/kolkata';
import {
  CITIES,
  CITY_BY_SLUG,
  STATE_BY_SLUG,
  citiesInDistrict,
  cityPath,
} from '@/lib/locations';
import { cityMetaDescription, cityMetaTitle } from '@/lib/locations/content';
import {
  bannedHits,
  inRange,
  jaccard,
  shingles,
  wordCount,
  worstOverlap,
} from './helpers/content-checks';
import { townBatches } from './helpers/batches';
import type { PlaceProfile } from '@/lib/locations/types';

const BATCHES = townBatches<TownData>();
const PLAN_SLUGS = new Set(TOWN_PLAN.map((p) => p.slug));
const DISTRICT_NAMES = STATE_BY_SLUG['west-bengal'].districts;

/** Every field written specifically for the place. */
function profileText(p: PlaceProfile): string {
  return [
    p.summary,
    p.housing,
    p.conditions,
    p.logistics,
    ...p.briefs,
    p.style,
    ...p.faqs.flatMap((f) => [f.question, f.answer]),
  ].join(' ');
}

describe('town plan coverage', () => {
  it('plan covers every town data file and nothing else', () => {
    const planned = new Set(TOWN_PLAN.map((p) => p.batch));
    expect([...planned].sort()).toEqual(Object.keys(BATCHES).sort());
  });

  it('plan slugs are unique, never repeat an existing city, and sit in a real district', () => {
    expect(PLAN_SLUGS.size).toBe(TOWN_PLAN.length);
    for (const p of TOWN_PLAN) {
      expect(DISTRICT_NAMES, `${p.slug} district`).toContain(p.district);
      expect(
        CITIES.filter((c) => c.slug === p.slug).length,
        `${p.slug} duplicates a city`,
      ).toBeLessThanOrEqual(1);
    }
  });

  it('every planned slug has exactly one entry in the batch file the plan names', () => {
    for (const p of TOWN_PLAN) {
      const hits = BATCHES[p.batch].filter((t) => t.slug === p.slug);
      expect(hits.length, `${p.slug} in ${p.batch}`).toBe(1);
      expect(hits[0].name, p.slug).toBe(p.name);
      expect(hits[0].district, p.slug).toBe(p.district);
    }
  });

  it('has no entry outside the plan and no duplicate slug', () => {
    const slugs = TOWNS.map((t) => t.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const [batch, entries] of Object.entries(BATCHES))
      for (const t of entries) {
        expect(PLAN_SLUGS.has(t.slug), `${t.slug} is not planned`).toBe(true);
        const planned = TOWN_PLAN.find((p) => p.slug === t.slug);
        expect(planned?.batch, `${t.slug} is in the wrong file`).toBe(batch);
      }
  });
});

describe('town entries', () => {
  it('have every field and respect the word ranges', () => {
    for (const t of TOWNS) {
      const id = t.slug;
      const p = t.profile;
      expect(t.name.length, id).toBeGreaterThan(2);
      expect(inRange(wordCount(p.summary), 30, 50), `${id} summary`).toBe(true);
      expect(inRange(wordCount(p.housing), 50, 90), `${id} housing`).toBe(true);
      expect(inRange(wordCount(p.conditions), 45, 80), `${id} conditions`).toBe(
        true,
      );
      expect(inRange(wordCount(p.logistics), 40, 70), `${id} logistics`).toBe(
        true,
      );
      expect(p.briefs.length, `${id} briefs`).toBeGreaterThanOrEqual(3);
      expect(p.briefs.length, `${id} briefs`).toBeLessThanOrEqual(5);
      for (const b of p.briefs)
        expect(inRange(wordCount(b), 12, 30), `${id} brief: ${b}`).toBe(true);
      expect(inRange(wordCount(p.style), 30, 55), `${id} style`).toBe(true);
      expect(p.landmarks.length, `${id} landmarks`).toBeGreaterThanOrEqual(0);
      expect(p.landmarks.length, `${id} landmarks`).toBeLessThanOrEqual(4);
      expect(p.localities.length, `${id} localities`).toBeGreaterThanOrEqual(0);
      expect(p.localities.length, `${id} localities`).toBeLessThanOrEqual(8);
    }
  });

  it('have exactly 4 FAQs with answers of 30 to 80 words', () => {
    for (const t of TOWNS) {
      expect(t.profile.faqs.length, t.slug).toBe(4);
      for (const f of t.profile.faqs) {
        expect(
          f.question.trim().endsWith('?'),
          `${t.slug}: ${f.question}`,
        ).toBe(true);
        const c = wordCount(f.answer);
        expect(c >= 30 && c <= 80, `${t.slug} answer is ${c} words`).toBe(true);
      }
      expect(new Set(t.profile.faqs.map((f) => f.question)).size, t.slug).toBe(
        4,
      );
    }
  });

  it('nearby references resolve to other town or city pages', () => {
    for (const t of TOWNS) {
      expect(t.nearby.length, `${t.slug} nearby`).toBeGreaterThanOrEqual(2);
      expect(t.nearby.length, `${t.slug} nearby`).toBeLessThanOrEqual(5);
      expect(new Set(t.nearby).size, t.slug).toBe(t.nearby.length);
      for (const s of t.nearby) {
        expect(s === t.slug, `${t.slug} lists itself`).toBe(false);
        expect(CITY_BY_SLUG[s], `${t.slug} → ${s}`).toBeDefined();
      }
    }
  });

  it('keep geo inside West Bengal', () => {
    for (const t of TOWNS) {
      expect(t.geo.lat, `${t.slug} lat`).toBeGreaterThan(21.4);
      expect(t.geo.lat, `${t.slug} lat`).toBeLessThan(27.3);
      expect(t.geo.lng, `${t.slug} lng`).toBeGreaterThan(85.7);
      expect(t.geo.lng, `${t.slug} lng`).toBeLessThan(89.9);
    }
  });

  it('use no banned superlatives, no rupee figures and no invented counts', () => {
    for (const t of TOWNS) {
      const all = JSON.stringify(t);
      expect(bannedHits(all), t.slug).toEqual([]);
      expect(all.includes('₹'), `${t.slug} has a rupee sign`).toBe(false);
      expect(/\bRs\.?\s?\d/.test(all), `${t.slug} has Rs figure`).toBe(false);
      expect(
        /we (?:have|'ve) (?:done|completed|delivered|built)|projects? (?:completed|delivered) in/i.test(
          all,
        ),
        `${t.slug} claims past work`,
      ).toBe(false);
    }
  });

  it('do not read alike: under 8% shared 6-word sequences between any pair', () => {
    const worst = worstOverlap(
      TOWNS.map((t) => ({ id: t.slug, text: profileText(t.profile) })),
    );
    expect(
      worst.score,
      `${worst.a} and ${worst.b} overlap ${(worst.score * 100).toFixed(1)}%`,
    ).toBeLessThanOrEqual(0.08);
  });

  it('do not share sentence openings across entries', () => {
    const seen = new Map<string, string>();
    for (const t of TOWNS) {
      const opening = t.profile.summary
        .toLowerCase()
        .split(/\s+/)
        .slice(0, 4)
        .join(' ');
      expect(
        seen.get(opening),
        `${t.slug} opens like ${seen.get(opening)}`,
      ).toBe(undefined);
      seen.set(opening, t.slug);
    }
  });
});

describe('every location text is distinct from every other', () => {
  it('shares under 10% of 6-word sequences between any two pages, across all location data', () => {
    const items = [
      ...TOWNS.map((t) => ({
        id: `town:${t.slug}`,
        text: profileText(t.profile),
      })),
      ...Object.entries(WB_CORE_PROFILES).map(([slug, p]) => ({
        id: `city:${slug}`,
        text: profileText(p),
      })),
      ...NEIGHBOURHOODS.map((n) => ({
        id: `area:${n.slug}`,
        text: [n.summary, n.housingStock, ...n.briefs, n.access, n.style].join(
          ' ',
        ),
      })),
      ...DISTRICTS.map((d) => ({
        id: `district:${d.slug}`,
        text: [
          d.summary,
          d.housing,
          d.conditions,
          d.logistics,
          ...d.briefs,
        ].join(' '),
      })),
      ...KOLKATA_SERVICE_CONTENT.map((k) => ({
        id: `service:${k.slug}`,
        text: [k.summary, k.whyKolkata, ...k.briefs, k.specification].join(' '),
      })),
    ];
    // Pairwise over every page is the point; the sets are built once.
    const sets = items.map((i) => ({ id: i.id, s: shingles(i.text) }));
    let worst = { a: '', b: '', score: 0 };
    for (let i = 0; i < sets.length; i++)
      for (let j = i + 1; j < sets.length; j++) {
        const score = jaccard(sets[i].s, sets[j].s);
        if (score > worst.score)
          worst = { a: sets[i].id, b: sets[j].id, score };
      }
    expect(
      worst.score,
      `${worst.a} and ${worst.b} overlap ${(worst.score * 100).toFixed(1)}%`,
    ).toBeLessThanOrEqual(0.1);
  });
});

describe('town registry', () => {
  it('turns a town into a West Bengal city entry at the Kolkata baseline', () => {
    for (const t of TOWNS) {
      const c = townToCity(t);
      expect(c.state).toBe('west-bengal');
      expect(c.priceIndex).toBe(1);
      expect(c.district).toBe(t.district);
      expect(cityPath(c)).toBe(`/interior-designers/west-bengal/${t.slug}`);
      expect(c.profile).toBe(t.profile);
    }
  });

  it('lists every town under the district it names', () => {
    for (const t of TOWNS)
      expect(
        citiesInDistrict(t.district).map((c) => c.slug),
        t.slug,
      ).toContain(t.slug);
  });

  it('builds a unique title and a description from the profile summary', () => {
    const titles = new Set<string>();
    for (const t of TOWNS) {
      const c = townToCity(t);
      expect(cityMetaTitle(c)).toBe(
        `Interior Designers in ${t.name} | Silver Storey`,
      );
      expect(cityMetaDescription(c)).toContain(
        `Interior designers in ${t.name}`,
      );
      titles.add(cityMetaTitle(c));
    }
    expect(titles.size).toBe(TOWNS.length);
  });
});
