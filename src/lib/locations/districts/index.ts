import type { DistrictData } from './types';
import { DISTRICTS_A } from './data/a';
import { DISTRICTS_B } from './data/b';
import { DISTRICTS_C } from './data/c';
import { DISTRICTS_D } from './data/d';

export type { DistrictData } from './types';
export { DISTRICT_PLAN } from './plan';

export const DISTRICTS: DistrictData[] = [
  ...DISTRICTS_A,
  ...DISTRICTS_B,
  ...DISTRICTS_C,
  ...DISTRICTS_D,
];

export const DISTRICT_BY_SLUG: Record<string, DistrictData> =
  Object.fromEntries(DISTRICTS.map((d) => [d.slug, d]));

export function getDistrict(slug: string): DistrictData | undefined {
  return DISTRICT_BY_SLUG[slug];
}

/** The district page for a district name as written in states.ts, if one exists. */
export function getDistrictByName(name: string): DistrictData | undefined {
  return DISTRICTS.find((d) => d.name === name);
}

export function districtPath(d: DistrictData): string {
  return `/interior-designers/west-bengal/districts/${d.slug}`;
}
