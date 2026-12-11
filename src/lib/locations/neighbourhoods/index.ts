import type { NeighbourhoodData } from './types';
import { SOUTH_1_NEIGHBOURHOODS } from './data/south-1';
import { SOUTH_2_NEIGHBOURHOODS } from './data/south-2';
import { SOUTH_EAST_NEIGHBOURHOODS } from './data/south-east';
import { CENTRAL_NEIGHBOURHOODS } from './data/central';
import { SALT_LAKE_NEW_TOWN_NEIGHBOURHOODS } from './data/salt-lake-new-town';
import { NORTH_NEIGHBOURHOODS } from './data/north';

export type { NeighbourhoodData, HomeType, KolkataZone } from './types';
export { NEIGHBOURHOOD_PLAN } from './plan';

export const NEIGHBOURHOODS: NeighbourhoodData[] = [
  ...SOUTH_1_NEIGHBOURHOODS,
  ...SOUTH_2_NEIGHBOURHOODS,
  ...SOUTH_EAST_NEIGHBOURHOODS,
  ...CENTRAL_NEIGHBOURHOODS,
  ...SALT_LAKE_NEW_TOWN_NEIGHBOURHOODS,
  ...NORTH_NEIGHBOURHOODS,
];

export const NEIGHBOURHOOD_BY_SLUG: Record<string, NeighbourhoodData> =
  Object.fromEntries(NEIGHBOURHOODS.map((n) => [n.slug, n]));

export function getNeighbourhood(
  citySlug: string,
  areaSlug: string,
): NeighbourhoodData | undefined {
  const n = NEIGHBOURHOOD_BY_SLUG[areaSlug];
  return n && n.city === citySlug ? n : undefined;
}

export function neighbourhoodsInCity(citySlug: string): NeighbourhoodData[] {
  return NEIGHBOURHOODS.filter((n) => n.city === citySlug);
}

export function neighbourhoodPath(n: NeighbourhoodData): string {
  return `/interior-designers/west-bengal/${n.city}/${n.slug}`;
}
