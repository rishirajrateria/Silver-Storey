import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { CITIES, STATES } from '@/lib/locations';
import { NEIGHBOURHOODS } from '@/lib/locations/neighbourhoods';
import { NEIGHBOURHOOD_PLAN } from '@/lib/locations/neighbourhoods/plan';
import { DISTRICTS } from '@/lib/locations/districts';
import {
  cityMetaDescription,
  cityMetaTitle,
  stateMetaDescription,
  stateMetaTitle,
} from '@/lib/locations/content';
import {
  cityNameOf,
  hubNeighbourhoods,
  neighbourhoodMetaDescription,
  neighbourhoodMetaTitle,
  neighbourhoodTitle,
  zoneAnchor,
} from '@/lib/locations/neighbourhoods/content';
import {
  districtMetaDescription,
  districtMetaTitle,
} from '@/lib/locations/districts/content';
import {
  DELIVERY_PHRASE,
  LOCATIONS_LAST_REVIEWED,
  composeDescription,
  lastReviewedLabel,
  placeTitle,
} from '@/lib/locations/meta';
import { fitDescription, fitTitle } from '@/lib/seo/metadata';
import { webPageSchema } from '@/lib/seo/schema';
import { ARTICLES } from '@/lib/blog';
import {
  guidesForNeighbourhood,
  guidesForPlaceText,
  guidesForTown,
  servicesForBriefs,
  servicesForNeighbourhood,
} from '@/lib/related';

type Page = { kind: string; place: string; title: string; description: string };

const PAGES: Page[] = [
  ...CITIES.map((c) => ({
    kind: 'city',
    place: c.name,
    title: cityMetaTitle(c),
    description: cityMetaDescription(c),
  })),
  ...NEIGHBOURHOODS.map((n) => ({
    kind: 'neighbourhood',
    place: n.name,
    title: neighbourhoodMetaTitle(n),
    description: neighbourhoodMetaDescription(n),
  })),
  ...DISTRICTS.map((d) => ({
    kind: 'district',
    place: d.name,
    title: districtMetaTitle(d),
    description: districtMetaDescription(d),
  })),
  ...STATES.filter((s) => s.slug === 'west-bengal').map((s) => ({
    kind: 'hub',
    place: s.name,
    title: stateMetaTitle(s),
    description: stateMetaDescription(s),
  })),
];

describe('composeDescription', () => {
  it('fits 120–155 characters, ends on a full stop and never on an ellipsis', () => {
    const d = composeDescription({
      lead: 'Interior designers in Taki.',
      source:
        'Taki stands on the bank of the Ichamati, the river that forms part of the border with Bangladesh.',
      key: '/taki',
    });
    expect(d.length).toBeGreaterThanOrEqual(120);
    expect(d.length).toBeLessThanOrEqual(155);
    expect(d.endsWith('.')).toBe(true);
    expect(d).not.toContain('…');
    expect(d).toContain('Taki stands on the bank of the Ichamati');
  });

  it('falls back to lead plus differentiator when the source has no usable clause', () => {
    const d = composeDescription({
      lead: 'Interior designers in Nowhere, Kolkata.',
      source: '',
      key: '/nowhere',
    });
    expect(d.length).toBeGreaterThanOrEqual(120);
    expect(d.length).toBeLessThanOrEqual(155);
  });

  it('uses the exact 45-day wording from site facts', () => {
    expect(DELIVERY_PHRASE).toBe('delivery within 45 days of design sign-off');
  });
});

describe('every location page description', () => {
  it('is 120–155 characters, ends on a sentence and has the keyword and place', () => {
    for (const p of PAGES) {
      const ctx = `${p.kind} ${p.place}`;
      expect(p.description.length, ctx).toBeGreaterThanOrEqual(120);
      expect(p.description.length, ctx).toBeLessThanOrEqual(155);
      expect(p.description, ctx).not.toMatch(/…|\.\.\./);
      expect(p.description.endsWith('.'), ctx).toBe(true);
      expect(p.description, ctx).toMatch(/interior designers/i);
      expect(p.description, ctx).toContain(p.place);
      // The builder must not have to trim it.
      expect(fitDescription(p.description), ctx).toBe(p.description);
    }
  });

  it('is unique across all pages', () => {
    const seen = new Map<string, string>();
    for (const p of PAGES) {
      expect(
        seen.has(p.description),
        `${p.place} repeats ${seen.get(p.description)}`,
      ).toBe(false);
      seen.set(p.description, p.place);
    }
    expect(PAGES.length).toBeGreaterThan(240);
  });

  it('promises delivery only with the sign-off condition', () => {
    for (const p of PAGES)
      if (/45/.test(p.description))
        expect(p.description, p.place).toContain(
          'within 45 days of design sign-off',
        );
  });
});

describe('every location page title', () => {
  it('is at most 65 characters after fitting and contains the place', () => {
    for (const p of PAGES) {
      const t = fitTitle(p.title);
      expect(t.length, t).toBeLessThanOrEqual(65);
      expect(t, p.place).toContain(p.place);
    }
  });

  it('keeps the city on every neighbourhood title and drops the brand first', () => {
    for (const n of NEIGHBOURHOODS) {
      const t = fitTitle(neighbourhoodMetaTitle(n));
      expect(t, n.slug).toContain(cityNameOf(n));
      if (!t.includes('Silver Storey'))
        expect(t, n.slug).toBe(neighbourhoodTitle(n));
    }
    const long = NEIGHBOURHOODS.find((n) => n.slug === 'salt-lake-sector-ii')!;
    expect(fitTitle(neighbourhoodMetaTitle(long))).toContain('Kolkata');
  });

  it('placeTitle adds the brand only when the whole title fits', () => {
    expect(placeTitle('Interior Designers in Alipore, Kolkata')).toBe(
      'Interior Designers in Alipore, Kolkata | Silver Storey',
    );
    const long =
      'Interior Designers in New Town Action Area III (Outer), Kolkata';
    expect(placeTitle(long)).toBe(long);
  });

  it('fitTitle drops the brand before it shortens the place', () => {
    const t = fitTitle(
      'Interior Designers in Salt Lake Sector II, Kolkata | Silver Storey',
    );
    expect(t).toBe('Interior Designers in Salt Lake Sector II, Kolkata');
  });

  it('gives sibling pages titles that differ by more than a number', () => {
    const clusters = [/^salt-lake-sector-/, /^new-town-action-area-/];
    for (const re of clusters) {
      const sibs = NEIGHBOURHOODS.filter((n) => re.test(n.slug));
      expect(sibs.length).toBeGreaterThan(2);
      const stripped = sibs.map((n) =>
        neighbourhoodTitle(n).replace(/\b(I|II|III|IV|V)\b/g, '#'),
      );
      expect(new Set(stripped).size).toBe(sibs.length);
    }
  });
});

describe('review date', () => {
  it('is one honest constant, emitted as dateModified and shown as text', () => {
    expect(LOCATIONS_LAST_REVIEWED).toBe('2026-12-12');
    expect(lastReviewedLabel()).toBe('12 December 2026');
    const node = webPageSchema({
      name: 'x',
      description: 'y',
      path: '/x',
      dateModified: LOCATIONS_LAST_REVIEWED,
    });
    expect(node.dateModified).toBe('2026-12-12');
  });

  it('is used by every location page template', () => {
    const root = path.join(process.cwd(), 'src/app/(site)/interior-designers');
    const files = [
      '[state]/page.tsx',
      '[state]/[city]/page.tsx',
      '[state]/[city]/[area]/page.tsx',
      '[state]/districts/[district]/page.tsx',
    ];
    for (const f of files)
      expect(fs.readFileSync(path.join(root, f), 'utf8'), f).toContain(
        'dateModified: LOCATIONS_LAST_REVIEWED',
      );
  });

  it('keeps HowTo markup to the page that prints the steps', () => {
    const root = path.join(process.cwd(), 'src/app/(site)/interior-designers');
    for (const f of [
      '[state]/page.tsx',
      '[state]/[city]/[area]/page.tsx',
      '[state]/districts/[district]/page.tsx',
    ])
      expect(fs.readFileSync(path.join(root, f), 'utf8'), f).not.toMatch(
        /howToSchema\(/,
      );
    const city = fs.readFileSync(
      path.join(root, '[state]/[city]/page.tsx'),
      'utf8',
    );
    expect(city).toMatch(/isHQ &&\s*howToSchema\(/);
    expect(city).not.toContain('totalTime');
  });
});

describe('zones and landmarks', () => {
  it('labels the eastern places East Kolkata in the data and the plan', () => {
    for (const slug of [
      'em-bypass',
      'tangra',
      'beliaghata',
      'phoolbagan',
      'maniktala',
    ]) {
      expect(NEIGHBOURHOODS.find((n) => n.slug === slug)!.zone, slug).toBe(
        'East Kolkata',
      );
      expect(NEIGHBOURHOOD_PLAN.find((n) => n.slug === slug)!.zone, slug).toBe(
        'East Kolkata',
      );
    }
  });

  it('never lists a place as its own or another neighbourhood’s landmark', () => {
    const names = new Set(
      NEIGHBOURHOODS.map((n) => n.name.replace(/\s*\(.*\)/, '').toLowerCase()),
    );
    names.delete('vip road');
    names.delete('em bypass');
    for (const n of NEIGHBOURHOODS)
      for (const l of n.landmarks) {
        const k = l
          .replace(/\s*\(nearby\)/i, '')
          .replace(/ area$/i, '')
          .toLowerCase();
        expect(names.has(k), `${n.slug}: ${l}`).toBe(false);
      }
  });

  it('gives each zone a stable anchor', () => {
    expect(zoneAnchor('Salt Lake and New Town')).toBe(
      'zone-salt-lake-and-new-town',
    );
    expect(zoneAnchor('East Kolkata')).toBe('zone-east-kolkata');
  });
});

describe('sibling clusters', () => {
  it('only contrast with a sibling that exists, and never invent a qualifier twice', () => {
    const withQualifier = NEIGHBOURHOODS.filter((n) => n.qualifier);
    expect(new Set(withQualifier.map((n) => n.qualifier)).size).toBe(
      withQualifier.length,
    );
    for (const n of NEIGHBOURHOODS.filter((x) => x.differsFrom)) {
      const sib = NEIGHBOURHOODS.find((x) => x.slug === n.differsFrom!.slug);
      expect(sib, n.slug).toBeDefined();
      expect(sib!.slug).not.toBe(n.slug);
      expect(n.differsFrom!.text.length, n.slug).toBeGreaterThan(40);
    }
  });

  it('links every neighbourhood from at least two others', () => {
    const inbound = new Map<string, number>();
    for (const n of NEIGHBOURHOODS)
      for (const s of n.nearby) inbound.set(s, (inbound.get(s) ?? 0) + 1);
    for (const n of NEIGHBOURHOODS)
      expect(inbound.get(n.slug) ?? 0, n.slug).toBeGreaterThanOrEqual(
        n.city === 'siliguri' ? 1 : 2,
      );
  });
});

describe('hub', () => {
  it('names a short list of neighbourhoods, not the whole grid', () => {
    const picks = hubNeighbourhoods();
    expect(picks.length).toBeGreaterThanOrEqual(8);
    expect(picks.length).toBeLessThan(20);
  });
});

describe('town and district copy', () => {
  const dataDirs = [
    'src/lib/locations/towns/data',
    'src/lib/locations/districts/data',
    'src/lib/locations/cities/profiles',
  ];
  const sources = dataDirs.flatMap((d) =>
    fs
      .readdirSync(path.join(process.cwd(), d))
      .filter((f) => f.endsWith('.ts'))
      .map((f) => ({
        file: `${d}/${f}`,
        text: fs.readFileSync(path.join(process.cwd(), d, f), 'utf8'),
      })),
  );

  it('words the 45-day promise with the sign-off condition everywhere', () => {
    for (const s of sources) {
      const sentences =
        s.text.match(/[^.!?\n]*(?:45[- ]day|forty-five|45 days)[^.!?\n]*/gi) ??
        [];
      for (const sentence of sentences) {
        expect(sentence, `${s.file}: ${sentence}`).toMatch(/sign-off/);
        expect(sentence, s.file).not.toMatch(
          /\b(is|are|takes?) 45 days\b|45 days (after|from)|spare days/i,
        );
      }
    }
  });

  it('makes no promise about distance, other appointments or travel-free claims', () => {
    for (const s of sources) {
      expect(s.text, s.file).not.toMatch(
        /whatever the distance|wherever we install|as anywhere else|other (Malda|coastal)/i,
      );
    }
  });

  it('states the claim-cost exclusion in the far-town warranty answers', () => {
    const far = sources.filter((s) => /towns\/data\/t[78]\.ts$/.test(s.file));
    const text = far.map((s) => s.text).join('\n');
    expect(text).toMatch(
      /Labour, installation and transport charges on a claim/,
    );
  });
});

describe('contextual links', () => {
  const slugs = new Set(ARTICLES.map((a) => a.slug));

  it('points neighbourhoods at guides that exist, chosen by the page', () => {
    const picks = new Map<string, string>();
    for (const n of NEIGHBOURHOODS) {
      const g = guidesForNeighbourhood(n);
      expect(g.length, n.slug).toBeGreaterThanOrEqual(2);
      expect(g.length, n.slug).toBeLessThanOrEqual(3);
      for (const a of g) expect(slugs.has(a.slug), a.slug).toBe(true);
      picks.set(n.slug, g.map((a) => a.slug).join(','));
    }
    expect(new Set(picks.values()).size).toBeGreaterThan(8);
  });

  it('picks the new-township guide for New Town and the renovation guide for old flats', () => {
    const nt = NEIGHBOURHOODS.find((n) => n.slug === 'new-town')!;
    expect(guidesForNeighbourhood(nt).map((a) => a.slug)).toContain(
      'new-town-rajarhat-interior-cost',
    );
    const text =
      'Older cooperative flats from the 1970s, with dated wiring and seepage.';
    expect(guidesForPlaceText(text).map((a) => a.slug)).toContain(
      'old-south-kolkata-flat-renovation-cost',
    );
  });

  it('chooses services from the briefs rather than one fixed list', () => {
    const sets = new Set(
      NEIGHBOURHOODS.map((n) =>
        servicesForNeighbourhood(n)
          .map((s) => s.slug)
          .join(','),
      ),
    );
    expect(sets.size).toBeGreaterThan(20);
    const s = servicesForBriefs([
      'A pooja room and a wardrobe wall for the bedroom.',
    ]);
    const slugsOut = s.map((x) => x.slug);
    expect(slugsOut).toContain('pooja-room-design');
    expect(slugsOut).toContain('wardrobe-design');
    expect(s.length).toBeGreaterThanOrEqual(4);
  });

  it('gives every town up to three guides that exist', () => {
    for (const c of CITIES.filter((x) => x.profile)) {
      const g = guidesForTown(c);
      expect(g.length, c.slug).toBeGreaterThanOrEqual(2);
      expect(g.length, c.slug).toBeLessThanOrEqual(3);
      for (const a of g) expect(slugs.has(a.slug)).toBe(true);
    }
  });
});
