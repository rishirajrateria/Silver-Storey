import { describe, it, expect } from 'vitest';
import {
  CITIES,
  STATES,
  STATE_BY_SLUG,
  CITY_BY_SLUG,
  SERVICE_CITIES,
  citiesInDistrict,
} from '@/lib/locations';
import { SERVICES } from '@/lib/services';

describe('location dataset integrity', () => {
  it('has unique state and city slugs', () => {
    expect(new Set(STATES.map((s) => s.slug)).size).toBe(STATES.length);
    expect(new Set(CITIES.map((c) => c.slug)).size).toBe(CITIES.length);
  });

  it('covers West Bengal only, with its 23 districts', () => {
    expect(STATES.map((s) => s.slug)).toEqual(['west-bengal']);
    expect(STATE_BY_SLUG['west-bengal'].districts).toHaveLength(23);
    for (const c of CITIES) expect(c.state, c.slug).toBe('west-bengal');
  });

  it('every city belongs to a known district', () => {
    const districts = STATE_BY_SLUG['west-bengal'].districts;
    for (const c of CITIES) expect(districts, c.slug).toContain(c.district);
  });

  it('every nearby reference resolves to a real city or town', () => {
    for (const c of CITIES) {
      for (const n of c.nearby)
        expect(CITY_BY_SLUG[n], `${c.slug} → ${n}`).toBeDefined();
    }
  });

  it('city slugs never collide with their state slug or the districts folder', () => {
    for (const c of CITIES) {
      expect(c.slug === c.state, c.slug).toBe(false);
      expect(c.slug === 'districts', c.slug).toBe(false);
    }
  });

  it('every city has enough content to avoid thin pages and prices at the baseline', () => {
    for (const c of CITIES) {
      expect(c.localities.length, c.slug).toBeGreaterThanOrEqual(3);
      expect(c.housingNote.length, c.slug).toBeGreaterThan(60);
      expect(c.styleNote.length, c.slug).toBeGreaterThan(40);
      expect(c.priceIndex, c.slug).toBe(1);
    }
  });

  it('lists each town under its own district', () => {
    for (const d of STATE_BY_SLUG['west-bengal'].districts)
      for (const c of citiesInDistrict(d)) expect(c.district).toBe(d);
  });

  it('has a state intro and design notes that state no business numbers', () => {
    const s = STATE_BY_SLUG['west-bengal'];
    expect(s.intro.length).toBeGreaterThan(150);
    expect(s.designNotes.length).toBeGreaterThanOrEqual(3);
    const all = [s.intro, ...s.designNotes].join(' ');
    expect(all).not.toMatch(/\d{2,}\s*(?:\+|sq ?ft|projects|homes)/i);
    expect(all).not.toMatch(/best|leading|premier|guarantee/i);
  });

  it('only Kolkata has service pages', () => {
    expect(SERVICE_CITIES.map((c) => c.slug)).toEqual(['kolkata']);
  });
});

describe('service catalogue integrity', () => {
  it('has unique slugs and valid related links', () => {
    const slugs = new Set(SERVICES.map((s) => s.slug));
    expect(slugs.size).toBe(SERVICES.length);
    for (const s of SERVICES)
      for (const r of s.related)
        expect(slugs.has(r), `${s.slug} → ${r}`).toBe(true);
  });
});
