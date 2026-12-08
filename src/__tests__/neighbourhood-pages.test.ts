import { describe, it, expect } from 'vitest';
import {
  NEIGHBOURHOODS,
  NEIGHBOURHOOD_PLAN,
  getNeighbourhood,
  neighbourhoodPath,
} from '@/lib/locations/neighbourhoods';
import type { NeighbourhoodData } from '@/lib/locations/neighbourhoods';
import { SOUTH_1_NEIGHBOURHOODS } from '@/lib/locations/neighbourhoods/data/south-1';
import { SOUTH_2_NEIGHBOURHOODS } from '@/lib/locations/neighbourhoods/data/south-2';
import { SOUTH_EAST_NEIGHBOURHOODS } from '@/lib/locations/neighbourhoods/data/south-east';
import { CENTRAL_NEIGHBOURHOODS } from '@/lib/locations/neighbourhoods/data/central';
import { SALT_LAKE_NEW_TOWN_NEIGHBOURHOODS } from '@/lib/locations/neighbourhoods/data/salt-lake-new-town';
import { NORTH_NEIGHBOURHOODS } from '@/lib/locations/neighbourhoods/data/north';
import {
  neighbourhoodsByZone,
  nearbyNeighbourhoods,
  neighbourhoodMetaDescription,
  neighbourhoodMetaTitle,
} from '@/lib/locations/neighbourhoods/content';
import {
  isNeighbourhoodIndexable,
  isDistrictIndexable,
} from '@/lib/seo/indexing';
import { fitDescription, fitTitle } from '@/lib/seo/metadata';
import { placeNode, neighbourhoodArea, districtArea } from '@/lib/seo/schema';
import { CITY_BY_SLUG, STATE_BY_SLUG } from '@/lib/locations';
import {
  bannedHits,
  inRange,
  wordCount,
  worstOverlap,
} from './helpers/content-checks';

const BATCHES: Record<string, NeighbourhoodData[]> = {
  'south-1': SOUTH_1_NEIGHBOURHOODS,
  'south-2': SOUTH_2_NEIGHBOURHOODS,
  'south-east': SOUTH_EAST_NEIGHBOURHOODS,
  central: CENTRAL_NEIGHBOURHOODS,
  'salt-lake-new-town': SALT_LAKE_NEW_TOWN_NEIGHBOURHOODS,
  north: NORTH_NEIGHBOURHOODS,
};

const PLAN_SLUGS = new Set(NEIGHBOURHOOD_PLAN.map((p) => p.slug));

/** Every field that is written specifically for the place. */
function uniqueText(n: NeighbourhoodData): string {
  return [
    n.summary,
    n.housingStock,
    ...n.homes.flatMap((h) => [h.type, h.size, h.note]),
    ...n.briefs,
    n.access,
    n.style,
    ...n.faqs.flatMap((f) => [f.question, f.answer]),
  ].join(' ');
}

describe('neighbourhood plan coverage', () => {
  it('plan slugs are unique and every batch is a known file', () => {
    expect(PLAN_SLUGS.size).toBe(NEIGHBOURHOOD_PLAN.length);
    for (const p of NEIGHBOURHOOD_PLAN)
      expect(BATCHES[p.batch], `${p.slug} → ${p.batch}`).toBeDefined();
  });

  it('every planned slug has exactly one entry in the batch file the plan names', () => {
    for (const p of NEIGHBOURHOOD_PLAN) {
      const hits = BATCHES[p.batch].filter((n) => n.slug === p.slug);
      expect(hits.length, `${p.slug} in ${p.batch}`).toBe(1);
      expect(hits[0].name, p.slug).toBe(p.name);
      expect(hits[0].zone, p.slug).toBe(p.zone);
    }
  });

  it('has no entry outside the plan, and no duplicate slug', () => {
    const slugs = NEIGHBOURHOODS.map((n) => n.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const [batch, entries] of Object.entries(BATCHES))
      for (const n of entries) {
        expect(PLAN_SLUGS.has(n.slug), `${n.slug} is not planned`).toBe(true);
        const planned = NEIGHBOURHOOD_PLAN.find((p) => p.slug === n.slug);
        expect(planned?.batch, `${n.slug} is in the wrong file`).toBe(batch);
      }
  });
});

describe('neighbourhood entries', () => {
  it('have every field and respect the word ranges', () => {
    for (const n of NEIGHBOURHOODS) {
      const id = n.slug;
      expect(n.city, id).toBe('kolkata');
      expect(n.name.length, id).toBeGreaterThan(2);
      expect(inRange(wordCount(n.summary), 25, 45), `${id} summary`).toBe(true);
      expect(
        inRange(wordCount(n.housingStock), 50, 90),
        `${id} housingStock`,
      ).toBe(true);
      expect(n.homes.length, `${id} homes`).toBeGreaterThanOrEqual(2);
      expect(n.homes.length, `${id} homes`).toBeLessThanOrEqual(4);
      for (const h of n.homes) {
        expect(h.type.trim().length, `${id} home type`).toBeGreaterThan(0);
        expect(h.size.trim().length, `${id} home size`).toBeGreaterThan(0);
        expect(h.note.trim().length, `${id} home note`).toBeGreaterThan(0);
      }
      expect(n.briefs.length, `${id} briefs`).toBeGreaterThanOrEqual(3);
      expect(n.briefs.length, `${id} briefs`).toBeLessThanOrEqual(5);
      for (const b of n.briefs)
        expect(inRange(wordCount(b), 12, 30), `${id} brief: ${b}`).toBe(true);
      expect(inRange(wordCount(n.access), 40, 80), `${id} access`).toBe(true);
      expect(inRange(wordCount(n.style), 30, 60), `${id} style`).toBe(true);
      expect(n.landmarks.length, `${id} landmarks`).toBeGreaterThanOrEqual(1);
      expect(n.landmarks.length, `${id} landmarks`).toBeLessThanOrEqual(5);
    }
  });

  it('have exactly 3 FAQs with answers of 30 to 80 words', () => {
    for (const n of NEIGHBOURHOODS) {
      expect(n.faqs.length, n.slug).toBe(3);
      for (const f of n.faqs) {
        expect(
          f.question.trim().endsWith('?'),
          `${n.slug}: ${f.question}`,
        ).toBe(true);
        const c = wordCount(f.answer);
        expect(c >= 30 && c <= 80, `${n.slug} answer is ${c} words`).toBe(true);
      }
      expect(new Set(n.faqs.map((f) => f.question)).size, n.slug).toBe(3);
    }
  });

  it('nearby references resolve to other planned neighbourhoods', () => {
    for (const n of NEIGHBOURHOODS) {
      expect(n.nearby.length, `${n.slug} nearby`).toBeGreaterThanOrEqual(3);
      expect(n.nearby.length, `${n.slug} nearby`).toBeLessThanOrEqual(5);
      expect(new Set(n.nearby).size, n.slug).toBe(n.nearby.length);
      for (const s of n.nearby) {
        expect(s === n.slug, `${n.slug} lists itself`).toBe(false);
        expect(PLAN_SLUGS.has(s), `${n.slug} → ${s}`).toBe(true);
      }
    }
  });

  it('keep geo inside Kolkata and PIN codes well formed', () => {
    for (const n of NEIGHBOURHOODS) {
      if (n.geo) {
        expect(n.geo.lat, `${n.slug} lat`).toBeGreaterThan(22.3);
        expect(n.geo.lat, `${n.slug} lat`).toBeLessThan(22.8);
        expect(n.geo.lng, `${n.slug} lng`).toBeGreaterThan(88.2);
        expect(n.geo.lng, `${n.slug} lng`).toBeLessThan(88.6);
      }
      for (const p of n.pin ?? [])
        expect(/^700\d{3}$/.test(p), `${n.slug} pin ${p}`).toBe(true);
    }
  });

  it('use no banned superlatives and no rupee figures', () => {
    for (const n of NEIGHBOURHOODS) {
      const all = JSON.stringify(n);
      expect(bannedHits(all), n.slug).toEqual([]);
      expect(all.includes('₹'), `${n.slug} has a rupee sign`).toBe(false);
      expect(/\bRs\.?\s?\d/.test(all), `${n.slug} has Rs figure`).toBe(false);
    }
  });

  it('do not read alike: under 8% shared 6-word sequences between any pair', () => {
    const worst = worstOverlap(
      NEIGHBOURHOODS.map((n) => ({ id: n.slug, text: uniqueText(n) })),
    );
    expect(
      worst.score,
      `${worst.a} and ${worst.b} overlap ${(worst.score * 100).toFixed(1)}%`,
    ).toBeLessThanOrEqual(0.08);
  });
});

describe('neighbourhood page helpers', () => {
  const sample: NeighbourhoodData = {
    slug: 'sample-area',
    name: 'Sample Area',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary: 'A short summary of the sample area.',
    housingStock: '',
    homes: [],
    briefs: [],
    access: '',
    style: '',
    landmarks: [],
    nearby: [],
    faqs: [],
  };

  it('build the path from city and slug', () => {
    expect(neighbourhoodPath(sample)).toBe(
      '/interior-designers/west-bengal/kolkata/sample-area',
    );
  });

  it('only resolve a neighbourhood under its own city', () => {
    expect(getNeighbourhood('mumbai', 'ballygunge')).toBeUndefined();
    expect(getNeighbourhood('kolkata', 'no-such-area')).toBeUndefined();
  });

  it('title is unique per place and the description is the entry summary', () => {
    expect(neighbourhoodMetaTitle(sample)).toBe(
      'Interior Designers in Sample Area, Kolkata | Silver Storey',
    );
    expect(fitTitle(neighbourhoodMetaTitle(sample)).length).toBeLessThanOrEqual(
      65,
    );
    expect(fitDescription(neighbourhoodMetaDescription(sample))).toBe(
      sample.summary,
    );
  });

  it('groups by zone in display order and drops empty zones', () => {
    const groups = neighbourhoodsByZone('kolkata');
    const zones = groups.map((g) => g.zone);
    const order = [
      'South Kolkata',
      'South-East Kolkata',
      'Central Kolkata',
      'East Kolkata',
      'Salt Lake and New Town',
      'North Kolkata',
    ];
    expect(zones).toEqual(order.filter((z) => zones.includes(z as never)));
    for (const g of groups) expect(g.items.length).toBeGreaterThan(0);
    expect(neighbourhoodsByZone('mumbai')).toEqual([]);
    expect(nearbyNeighbourhoods(sample)).toEqual([]);
  });

  it('are indexable only while West Bengal is an indexed state', () => {
    expect(isNeighbourhoodIndexable({ city: 'kolkata' })).toBe(true);
    expect(isDistrictIndexable()).toBe(true);
    expect(isDistrictIndexable('maharashtra')).toBe(false);
  });

  it('emit a Place contained in the City for areaServed', () => {
    const kolkata = CITY_BY_SLUG['kolkata'];
    const node = placeNode(
      neighbourhoodArea(sample, kolkata, STATE_BY_SLUG['west-bengal']),
    ) as Record<string, any>;
    expect(node['@type']).toBe('Place');
    expect(node.name).toBe('Sample Area');
    expect(node.containedInPlace['@type']).toBe('City');
    expect(node.containedInPlace.name).toBe('Kolkata');
    expect(node.containedInPlace.containedInPlace.name).toBe('West Bengal');
    const d = placeNode(
      districtArea({ name: 'Hooghly' }, STATE_BY_SLUG['west-bengal']),
    ) as Record<string, any>;
    expect(d['@type']).toBe('AdministrativeArea');
    expect(d.containedInPlace.name).toBe('West Bengal');
  });
});
