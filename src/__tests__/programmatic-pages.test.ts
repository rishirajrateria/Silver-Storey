import { describe, it, expect } from 'vitest';
import {
  CITIES,
  CITY_BY_SLUG,
  NEARBY_MAX_KM,
  distanceKm,
  nearbyCities,
} from '@/lib/locations';
import {
  BASE_PRICING,
  cityMetaDescription,
  cityMetaTitle,
  cityPricing,
  cityPricingNote,
  formatINR,
  lowerName,
  stateFaqs,
  stateHowWeWork,
  stateMetaDescription,
  stateMetaTitle,
} from '@/lib/locations/content';
import { STATE_BY_SLUG } from '@/lib/locations/states';
import { SCOPES } from '@/lib/estimate';
import { fitDescription, fitTitle } from '@/lib/seo/metadata';

describe('nearby cities', () => {
  it('never lists a place beyond the cap as near', () => {
    for (const c of CITIES)
      for (const n of nearbyCities(c))
        expect(distanceKm(c, n)!, `${c.slug} → ${n.slug}`).toBeLessThanOrEqual(
          NEARBY_MAX_KM,
        );
  });

  it('keeps the curated order for neighbours that really are near', () => {
    const slugs = nearbyCities(CITY_BY_SLUG.kolkata).map((n) => n.slug);
    expect(slugs.slice(0, 2)).toEqual(['howrah', 'barrackpore']);
    expect(slugs).not.toContain('siliguri');
  });

  it('never repeats a place or includes itself', () => {
    for (const c of CITIES) {
      const slugs = nearbyCities(c).map((n) => n.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
      expect(slugs).not.toContain(c.slug);
    }
  });

  it('does not list Howrah as a Kolkata neighbourhood — it has its own page', () => {
    expect(CITY_BY_SLUG.kolkata.localities).not.toContain('Howrah');
  });
});

describe('meta copy', () => {
  it('city titles are unique, fit the SERP and keep the brand', () => {
    const seen = new Set<string>();
    for (const c of CITIES) {
      const t = cityMetaTitle(c);
      expect(fitTitle(t), c.slug).toBe(t);
      expect(t).toMatch(/\| Silver Storey$/);
      expect(t).not.toMatch(/best/i);
      seen.add(t);
    }
    expect(seen.size).toBe(CITIES.length);
  });

  it('city descriptions are composed: keyword, place, 120–155 characters', () => {
    for (const c of CITIES.filter((x) => x.profile)) {
      const d = cityMetaDescription(c);
      expect(d, c.slug).toContain(c.name);
      expect(d, c.slug).toMatch(/interior designers/i);
      expect(d.length, c.slug).toBeGreaterThanOrEqual(120);
      expect(fitDescription(d), c.slug).toBe(d);
      expect(d, c.slug).not.toMatch(/Kitchens from/);
    }
  });

  it('the West Bengal hub has a readable title and description', () => {
    const s = STATE_BY_SLUG['west-bengal'];
    expect(stateMetaTitle(s)).toBe(
      'Interior Designers in West Bengal | Silver Storey',
    );
    const d = stateMetaDescription(s);
    expect(d.length).toBeLessThanOrEqual(155);
    expect(d).not.toMatch(/best|India\b/);
    expect(stateHowWeWork(s)).toMatch(/Tangra/);
  });
});

describe('price book', () => {
  it('is the estimator scopes at the Kolkata baseline, with no per-place price', () => {
    expect(cityPricing()).toBe(BASE_PRICING);
    for (const row of BASE_PRICING) {
      const scope = SCOPES.find((s) => s.key === row.key)!;
      expect([row.from, row.to]).toEqual([scope.from, scope.to]);
    }
    expect(BASE_PRICING).toHaveLength(SCOPES.length);
  });

  it('says plainly that figures are the Kolkata baseline', () => {
    for (const c of CITIES) {
      const note = cityPricingNote(c);
      expect(note, c.slug).toMatch(/Kolkata baseline/);
      expect(note, c.slug).toMatch(/itemised for the actual building/);
      expect(note, c.slug).not.toMatch(/index|×|scaled/);
    }
  });

  it('formats lakh and crore', () => {
    expect(formatINR(140000)).toBe('₹1.4 L');
    expect(formatINR(25000000)).toBe('₹2.5 Cr');
  });
});

describe('state copy', () => {
  it('has FAQs that quote only baseline prices and say nothing about other states', () => {
    const faqs = stateFaqs(STATE_BY_SLUG['west-bengal']);
    expect(faqs.length).toBeGreaterThanOrEqual(5);
    const all = JSON.stringify(faqs);
    expect(all).not.toMatch(/Maharashtra|Karnataka|across India|pan-India/i);
    expect(all).toMatch(/₹1\.4 L/);
  });
});

describe('template text', () => {
  it('lower-cases names without mangling acronyms', () => {
    expect(lowerName('1BHK Interiors')).toBe('1BHK interiors');
    expect(lowerName('Modular Kitchen')).toBe('modular kitchen');
    expect(lowerName('BWP (boiling water proof) plywood or HDHMR')).toBe(
      'BWP (boiling water proof) plywood or HDHMR',
    );
    expect(lowerName('SS-304 hinges, channels')).toBe(
      'SS-304 hinges, channels',
    );
  });
});
