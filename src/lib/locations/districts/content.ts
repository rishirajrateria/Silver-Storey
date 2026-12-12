import type { DistrictData } from './types';
import { DISTRICTS, districtPath } from './index';
import { composeDescription, placeTitle } from '../meta';
import {
  CITY_BY_SLUG,
  citiesInDistrict,
  cityForDistrict,
  cityPath,
} from '../index';

export const DISTRICT_STATE_SLUG = 'west-bengal';

export function districtTitle(d: DistrictData): string {
  return `Interior Designers in ${d.name} District, West Bengal`;
}

/** "Interior Designers in X District" (brand only when it fits). */
export function districtMetaTitle(d: DistrictData): string {
  return placeTitle(`Interior Designers in ${d.name} District`);
}

/** Lead, one clause fitted from the district summary, fixed differentiator. */
export function districtMetaDescription(d: DistrictData): string {
  return composeDescription({
    lead: [
      `Interior designers in ${d.name} district, West Bengal.`,
      `Interior designers in ${d.name} district.`,
    ],
    source: d.summary,
    key: `/districts/${d.slug}`,
  });
}

/** Existing city entries a district entry points to, in the order written. */
export function nearbyCityEntries(d: DistrictData) {
  return d.nearbyCities
    .map((s) => CITY_BY_SLUG[s])
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
}

/**
 * Where a West Bengal district listed on the state page should link:
 * its own district page, else the city page that serves it, else nothing.
 * Purba Bardhaman resolves to the Bardhaman city page; Paschim Bardhaman
 * resolves to the city that declares it (Asansol, Durgapur) because the
 * town of Bardhaman is not in that district.
 */
export function districtLink(
  stateSlug: string,
  districtName: string,
): { path: string; kind: 'district' | 'city' } | undefined {
  if (stateSlug === DISTRICT_STATE_SLUG) {
    const d = DISTRICTS.find((x) => x.name === districtName);
    if (d) return { path: districtPath(d), kind: 'district' };
  }
  const city = cityForDistrict(stateSlug, districtName);
  if (city) return { path: cityPath(city), kind: 'city' };
  if (/bardhaman/i.test(districtName) && CITY_BY_SLUG['bardhaman'])
    return { path: cityPath(CITY_BY_SLUG['bardhaman']), kind: 'city' };
  return undefined;
}

/**
 * Every city and town page whose district is this one, in display order.
 * A district that shares its name with a city (Howrah, Darjeeling,
 * Jalpaiguri) lists that city page here too.
 */
export function placesInDistrict(d: DistrictData) {
  return citiesInDistrict(d.name);
}
