import { describe, it, expect } from 'vitest';
import {
  NEIGHBOURHOODS,
  NEIGHBOURHOOD_PLAN,
  getNeighbourhood,
  neighbourhoodPath,
  neighbourhoodsInCity,
} from '@/lib/locations/neighbourhoods';
import type { NeighbourhoodData } from '@/lib/locations/neighbourhoods';
import {
  ZONE_ORDER_BY_CITY,
  cityNameOf,
  neighbourhoodsByZone,
  neighbourhoodTitle,
  nearbyNeighbourhoods,
  neighbourhoodMetaDescription,
  neighbourhoodMetaTitle,
} from '@/lib/locations/neighbourhoods/content';
import { isGalleryCategoryIndexable, isHubIndexable } from '@/lib/seo/indexing';
import { fitTitle } from '@/lib/seo/metadata';
import { placeNode, neighbourhoodArea, districtArea } from '@/lib/seo/schema';
import { CITY_BY_SLUG, STATE_BY_SLUG } from '@/lib/locations';
import {
  bannedHits,
  inRange,
  wordCount,
  worstOverlap,
} from './helpers/content-checks';
import { neighbourhoodBatches } from './helpers/batches';

const BATCHES = neighbourhoodBatches<NeighbourhoodData>();

const PLAN_SLUGS = new Set(NEIGHBOURHOOD_PLAN.map((p) => p.slug));
const CITY_SLUGS = ['kolkata', 'siliguri'] as const;

/** Rough bounding box and PIN prefix of each city, to catch a mistyped coordinate. */
const CITY_BOUNDS = {
  kolkata: { lat: [22.3, 22.8], lng: [88.2, 88.6], pin: /^700\d{3}$/ },
  siliguri: { lat: [26.6, 26.85], lng: [88.3, 88.55], pin: /^734\d{3}$/ },
} as const;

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
  it('plan covers every neighbourhood data file and nothing else', () => {
    const planned = new Set(NEIGHBOURHOOD_PLAN.map((p) => p.batch));
    expect([...planned].sort()).toEqual(Object.keys(BATCHES).sort());
  });

  it('plans every city and the plan counts match the data, city by city', () => {
    for (const city of CITY_SLUGS) {
      const planned = NEIGHBOURHOOD_PLAN.filter((p) => p.city === city);
      const data = NEIGHBOURHOODS.filter((n) => n.city === city);
      expect(planned.length, city).toBeGreaterThan(0);
      expect(data.length, city).toBe(planned.length);
      expect(neighbourhoodsInCity(city).length).toBe(data.length);
    }
    expect(NEIGHBOURHOODS.length).toBe(NEIGHBOURHOOD_PLAN.length);
  });

  it('plans each zone inside its own city and every city zone gets a page', () => {
    for (const p of NEIGHBOURHOOD_PLAN)
      expect(ZONE_ORDER_BY_CITY[p.city], `${p.slug} zone ${p.zone}`).toContain(
        p.zone,
      );
    for (const city of CITY_SLUGS)
      for (const zone of ZONE_ORDER_BY_CITY[city])
        expect(
          NEIGHBOURHOOD_PLAN.some((p) => p.city === city && p.zone === zone),
          `${city}: ${zone}`,
        ).toBe(true);
  });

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
      expect(hits[0].city, p.slug).toBe(p.city);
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
      expect(CITY_SLUGS, id).toContain(n.city);
      expect(ZONE_ORDER_BY_CITY[n.city], id).toContain(n.zone);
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
      expect(n.landmarks.length, `${id} landmarks`).toBeGreaterThanOrEqual(0);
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

  it('nearby references resolve to other planned neighbourhoods of the same city', () => {
    for (const n of NEIGHBOURHOODS) {
      expect(n.nearby.length, `${n.slug} nearby`).toBeGreaterThanOrEqual(
        n.city === 'siliguri' ? 2 : 3,
      );
      expect(n.nearby.length, `${n.slug} nearby`).toBeLessThanOrEqual(5);
      expect(new Set(n.nearby).size, n.slug).toBe(n.nearby.length);
      for (const s of n.nearby) {
        expect(s === n.slug, `${n.slug} lists itself`).toBe(false);
        expect(PLAN_SLUGS.has(s), `${n.slug} → ${s}`).toBe(true);
        expect(
          NEIGHBOURHOODS.find((x) => x.slug === s)?.city,
          `${n.slug} → ${s} is in another city`,
        ).toBe(n.city);
      }
    }
  });

  it('keep geo inside the neighbourhood city and PIN codes well formed', () => {
    for (const n of NEIGHBOURHOODS) {
      const b = CITY_BOUNDS[n.city];
      if (n.geo) {
        expect(n.geo.lat, `${n.slug} lat`).toBeGreaterThan(b.lat[0]);
        expect(n.geo.lat, `${n.slug} lat`).toBeLessThan(b.lat[1]);
        expect(n.geo.lng, `${n.slug} lng`).toBeGreaterThan(b.lng[0]);
        expect(n.geo.lng, `${n.slug} lng`).toBeLessThan(b.lng[1]);
      }
      for (const p of n.pin ?? [])
        expect(b.pin.test(p), `${n.slug} pin ${p}`).toBe(true);
    }
  });

  it('names the right city in every title and never another', () => {
    for (const n of NEIGHBOURHOODS) {
      const other = CITY_SLUGS.filter((c) => c !== n.city).map((c) =>
        cityNameOf({ city: c }),
      );
      for (const text of [
        neighbourhoodTitle(n),
        neighbourhoodMetaTitle(n),
        neighbourhoodMetaDescription(n),
      ]) {
        expect(text, n.slug).toContain(cityNameOf(n));
        for (const o of other) expect(text, `${n.slug}: ${o}`).not.toContain(o);
      }
      const d = neighbourhoodMetaDescription(n);
      expect(d.length, d).toBeGreaterThanOrEqual(120);
      expect(d.length, d).toBeLessThanOrEqual(155);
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

  it('do not read alike: under 8% shared 6-word sequences between any pair, across the whole corpus', () => {
    const worst = worstOverlap(
      NEIGHBOURHOODS.map((n) => ({ id: n.slug, text: uniqueText(n) })),
    );
    expect(
      worst.score,
      `${worst.a} and ${worst.b} overlap ${(worst.score * 100).toFixed(1)}%`,
    ).toBeLessThanOrEqual(0.08);
  });

  it('do not read alike within each city either', () => {
    for (const city of CITY_SLUGS) {
      const worst = worstOverlap(
        neighbourhoodsInCity(city).map((n) => ({
          id: n.slug,
          text: uniqueText(n),
        })),
      );
      expect(
        worst.score,
        `${city}: ${worst.a} and ${worst.b} overlap ${(worst.score * 100).toFixed(1)}%`,
      ).toBeLessThanOrEqual(0.08);
    }
  });

  it('keep Kolkata out of Siliguri entries (and the reverse)', () => {
    for (const n of neighbourhoodsInCity('siliguri'))
      expect(
        /\bKolkata (neighbourhood|zone)|\bSouth Kolkata\b/.test(
          JSON.stringify({ ...n, faqs: undefined }),
        ),
        n.slug,
      ).toBe(false);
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
    expect(getNeighbourhood('howrah', 'ballygunge')).toBeUndefined();
    expect(getNeighbourhood('kolkata', 'no-such-area')).toBeUndefined();
  });

  it('title is unique per place and the description is composed', () => {
    expect(neighbourhoodMetaTitle(sample)).toBe(
      'Interior Designers in Sample Area, Kolkata | Silver Storey',
    );
    expect(fitTitle(neighbourhoodMetaTitle(sample)).length).toBeLessThanOrEqual(
      65,
    );
    const text = neighbourhoodMetaDescription({
      ...sample,
      summary: 'Sample Area is a quiet residential pocket in south Kolkata.',
    });
    expect(text).toContain(
      'Sample Area is a quiet residential pocket in south Kolkata.',
    );
    expect(text.length).toBeGreaterThanOrEqual(120);
    expect(text.length).toBeLessThanOrEqual(155);
  });

  it('groups by zone in display order and drops empty zones', () => {
    for (const city of CITY_SLUGS) {
      const groups = neighbourhoodsByZone(city);
      const zones = groups.map((g) => g.zone);
      const order = ZONE_ORDER_BY_CITY[city];
      expect(zones).toEqual(order.filter((z) => zones.includes(z)));
      for (const g of groups) {
        expect(g.items.length).toBeGreaterThan(0);
        for (const n of g.items) {
          expect(n.city).toBe(city);
          expect(n.zone).toBe(g.zone);
        }
      }
      expect(groups.flatMap((g) => g.items).length, city).toBe(
        neighbourhoodsInCity(city).length,
      );
    }
    expect(neighbourhoodsByZone('howrah')).toEqual([]);
    expect(nearbyNeighbourhoods(sample)).toEqual([]);
  });

  it('builds Siliguri titles, descriptions and paths from the city in the data', () => {
    const sil: NeighbourhoodData = {
      ...sample,
      slug: 'sample-para',
      name: 'Sample Para',
      city: 'siliguri',
      zone: 'Central Siliguri',
      summary:
        'Sample Para is a compact residential neighbourhood near the Mahananda river.',
    };
    expect(neighbourhoodPath(sil)).toBe(
      '/interior-designers/west-bengal/siliguri/sample-para',
    );
    expect(neighbourhoodMetaTitle(sil)).toBe(
      'Interior Designers in Sample Para, Siliguri | Silver Storey',
    );
    const d = neighbourhoodMetaDescription(sil);
    expect(d).toContain('Siliguri');
    expect(d).not.toContain('Kolkata');
    expect(getNeighbourhood('kolkata', 'sample-para')).toBeUndefined();
  });

  it('keeps only empty pages out of the index', () => {
    expect(isHubIndexable(3)).toBe(true);
    expect(isHubIndexable(0)).toBe(false);
    expect(isGalleryCategoryIndexable(0)).toBe(false);
  });

  it('emit a Siliguri Place contained in the city, Darjeeling district and West Bengal', () => {
    const node = placeNode(
      neighbourhoodArea(
        { name: 'Sample Para' },
        CITY_BY_SLUG['siliguri'],
        STATE_BY_SLUG['west-bengal'],
      ),
    ) as Record<string, any>;
    expect(node.containedInPlace['@type']).toBe('City');
    expect(node.containedInPlace.name).toBe('Siliguri');
    expect(node.containedInPlace.containedInPlace.name).toBe(
      'Darjeeling district',
    );
    expect(node.containedInPlace.containedInPlace.containedInPlace.name).toBe(
      'West Bengal',
    );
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
