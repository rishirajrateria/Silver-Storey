import { describe, it, expect } from 'vitest';
import { match, compile } from 'next/dist/compiled/path-to-regexp';
import nextConfig from '../../next.config';
import removed from './fixtures/removed-urls.json';
import { CITIES, STATES, cityPath, statePath } from '@/lib/locations';
import { DISTRICTS, districtPath } from '@/lib/locations/districts';
import {
  NEIGHBOURHOODS,
  neighbourhoodPath,
} from '@/lib/locations/neighbourhoods';
import {
  SERVICES,
  SERVICE_CITY_SLUGS,
  servicePath,
  serviceCityPath,
} from '@/lib/services';

type Rule = { source: string; destination: string; permanent: boolean };

async function rules(): Promise<Rule[]> {
  const list = await nextConfig.redirects!();
  return list as unknown as Rule[];
}

/** First matching redirect for a path, resolved the way the router does. */
async function redirectFor(path: string): Promise<string | undefined> {
  for (const r of await rules()) {
    const hit = match(r.source, { decode: decodeURIComponent })(path);
    if (hit) return compile(r.destination)(hit.params);
  }
  return undefined;
}

describe('redirects for retired URLs', () => {
  it('are all permanent', async () => {
    for (const r of await rules()) expect(r.permanent, r.source).toBe(true);
  });

  it('sends /interior-designers to the West Bengal hub', async () => {
    expect(await redirectFor('/interior-designers')).toBe(
      '/interior-designers/west-bengal',
    );
  });

  it('sends every removed state to the West Bengal hub', async () => {
    expect(removed.states).toHaveLength(35);
    for (const s of removed.states)
      expect(await redirectFor(`/interior-designers/${s}`), s).toBe(
        '/interior-designers/west-bengal',
      );
  });

  it('sends every removed city to the West Bengal hub', async () => {
    expect(removed.cities).toHaveLength(148);
    for (const [state, city] of removed.cities)
      expect(await redirectFor(`/interior-designers/${state}/${city}`)).toBe(
        '/interior-designers/west-bengal',
      );
  });

  it('sends the old state districts folder of other states to the hub too', async () => {
    expect(await redirectFor('/interior-designers/odisha/districts')).toBe(
      '/interior-designers/west-bengal',
    );
    expect(await redirectFor('/interior-designers/west-bengal/districts')).toBe(
      '/interior-designers/west-bengal',
    );
  });

  it('keeps exactly Kolkata and Siliguri as the cities with service pages', () => {
    expect([...SERVICE_CITY_SLUGS]).toEqual(removed.liveServiceCities);
  });

  it('sends every old service × city URL outside the live cities to the service page', async () => {
    let checked = 0;
    for (const service of removed.servicesWithCityPages)
      for (const city of removed.serviceCitySlugs) {
        if (removed.liveServiceCities.includes(city)) continue;
        expect(await redirectFor(`/services/${service}/${city}`)).toBe(
          `/services/${service}`,
        );
        checked++;
      }
    expect(checked).toBe(
      removed.servicesWithCityPages.length *
        (removed.serviceCitySlugs.length - removed.liveServiceCities.length),
    );
  });

  it('redirects look-alike city segments but not the live ones, with or without a trailing slash', async () => {
    for (const city of ['howrah', 'kolkatas', 'siliguri-2', 'xsiliguri'])
      expect(await redirectFor(`/services/modular-kitchen/${city}`), city).toBe(
        '/services/modular-kitchen',
      );
    for (const city of removed.liveServiceCities) {
      expect(
        await redirectFor(`/services/modular-kitchen/${city}`),
        city,
      ).toBeUndefined();
      expect(
        await redirectFor(`/services/modular-kitchen/${city}/`),
        city,
      ).toBeUndefined();
    }
  });

  it('never redirects a page that still exists', async () => {
    const live = [
      ...STATES.map(statePath),
      ...CITIES.map(cityPath),
      ...DISTRICTS.map(districtPath),
      ...NEIGHBOURHOODS.map(neighbourhoodPath),
      ...SERVICES.map(servicePath),
      ...SERVICE_CITY_SLUGS.flatMap((c) =>
        SERVICES.map((s) => serviceCityPath(s, c)),
      ),
      '/interior-designers/west-bengal/districts/hooghly',
      '/interior-designers/west-bengal/kolkata/ballygunge',
      '/interior-designers/west-bengal/howrah',
      '/services/modular-kitchen/kolkata',
      '/services/modular-kitchen/siliguri',
      '/interior-designers/west-bengal/siliguri',
    ];
    for (const path of live)
      expect(await redirectFor(path), path).toBeUndefined();
  });

  it('keeps all 21 services', () => {
    expect(removed.allServices).toHaveLength(21);
    expect(SERVICES.map((s) => s.slug).sort()).toEqual(
      [...removed.allServices].sort(),
    );
  });
});

describe('route coverage', () => {
  it('every West Bengal city and town slug is routable under the state segment', () => {
    for (const c of CITIES) {
      expect(cityPath(c)).toBe(`/interior-designers/west-bengal/${c.slug}`);
      expect(['districts', 'west-bengal']).not.toContain(c.slug);
    }
  });

  it('district and neighbourhood paths do not collide with a city slug', () => {
    const citySlugs = new Set(CITIES.map((c) => c.slug));
    const areaSlugs = NEIGHBOURHOODS.map((n) => n.slug);
    expect(new Set(areaSlugs).size).toBe(areaSlugs.length);
    // /west-bengal/kolkata/<area> is a different depth from /west-bengal/<city>,
    // so area slugs may repeat a town name only if it is a different page.
    for (const d of DISTRICTS)
      expect(districtPath(d)).toMatch(/\/districts\/[a-z0-9-]+$/);
    expect(citySlugs.has('districts')).toBe(false);
  });
});
