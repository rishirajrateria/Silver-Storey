import type { CityData, StateData } from './types';
import { STATE_BY_SLUG } from './states';
import { WB_CITIES } from './cities/west-bengal';
import { TOWNS, townToCity } from './towns';

export type { CityData, StateData } from './types';
export { STATES, STATE_BY_SLUG } from './states';

/** The eleven established cities first, then every town page. All are in West Bengal. */
export const CITIES: CityData[] = [...WB_CITIES, ...TOWNS.map(townToCity)];

export const CITY_BY_SLUG: Record<string, CityData> = Object.fromEntries(
  CITIES.map((c) => [c.slug, c]),
);

export function getState(slug: string): StateData | undefined {
  return STATE_BY_SLUG[slug];
}

export function getCity(slug: string): CityData | undefined {
  return CITY_BY_SLUG[slug];
}

/** City must belong to the state segment in the URL, else treat as 404. */
export function getCityInState(stateSlug: string, citySlug: string) {
  const state = getState(stateSlug);
  const city = getCity(citySlug);
  if (!state || !city || city.state !== state.slug) return null;
  return { state, city };
}

export function citiesInState(stateSlug: string): CityData[] {
  return CITIES.filter((c) => c.state === stateSlug).sort(
    (a, b) => a.tier - b.tier || a.name.localeCompare(b.name),
  );
}

/** Cities and towns whose district is `districtName`, in display order. */
export function citiesInDistrict(districtName: string): CityData[] {
  return CITIES.filter((c) => c.district === districtName).sort(
    (a, b) => a.tier - b.tier || a.name.localeCompare(b.name),
  );
}

/**
 * Anything further than this is not "near" by any reading a visitor or a
 * search engine would accept.
 */
export const NEARBY_MAX_KM = 250;

/** Great-circle distance between two places, in km; undefined without coordinates. */
export function distanceKm(a: CityData, b: CityData): number | undefined {
  if (!a.geo || !b.geo) return undefined;
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = rad(b.geo.lat - a.geo.lat);
  const dLng = rad(b.geo.lng - a.geo.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.geo.lat)) *
      Math.cos(rad(b.geo.lat)) *
      Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/**
 * Places genuinely near `city`: the curated list first, then the rest of the
 * dataset by distance, every one within NEARBY_MAX_KM. A place whose distance
 * cannot be computed is the only thing allowed in without a measurement. The
 * list may be short for an isolated place, which is the honest answer.
 */
export function nearbyCities(city: CityData, limit = 6): CityData[] {
  const within = (other: CityData) => {
    const d = distanceKm(city, other);
    return d !== undefined && d <= NEARBY_MAX_KM;
  };
  const byDistance = (a: CityData, b: CityData) =>
    (distanceKm(city, a) ?? Infinity) - (distanceKm(city, b) ?? Infinity);

  const picked: CityData[] = [];
  const add = (c: CityData) => {
    if (c.slug !== city.slug && !picked.some((p) => p.slug === c.slug))
      picked.push(c);
  };

  city.nearby
    .map((s) => CITY_BY_SLUG[s])
    .filter((c): c is CityData => Boolean(c) && within(c))
    .forEach(add);

  if (picked.length < limit)
    CITIES.filter(within).sort(byDistance).forEach(add);

  if (picked.length < limit) {
    citiesInState(city.state)
      .filter((c) => distanceKm(city, c) === undefined)
      .forEach(add);
  }

  return picked.slice(0, limit);
}

export const TIER1_CITIES = CITIES.filter((c) => c.tier === 1);
export const TIER2_CITIES = CITIES.filter((c) => c.tier === 2);
/** Places with their own service pages: Kolkata only. */
export const SERVICE_CITIES = CITIES.filter((c) => c.slug === 'kolkata');

export function statePath(state: StateData | string) {
  const slug = typeof state === 'string' ? state : state.slug;
  return `/interior-designers/${slug}`;
}

export function cityPath(city: CityData) {
  return `/interior-designers/${city.state}/${city.slug}`;
}

/** District has a dedicated city page if a city in that state declares it. */
export function cityForDistrict(stateSlug: string, district: string) {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z]/g, '');
  const d = norm(district);
  return citiesInState(stateSlug).find(
    (c) =>
      (c.district &&
        (norm(c.district) === d ||
          norm(c.district).includes(d) ||
          d.includes(norm(c.district)))) ||
      norm(c.name) === d,
  );
}
