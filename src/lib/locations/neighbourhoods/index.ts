import type { NeighbourhoodData } from './types';
import { SOUTH_1_NEIGHBOURHOODS } from './data/south-1';
import { SOUTH_2_NEIGHBOURHOODS } from './data/south-2';
import { SOUTH_EAST_NEIGHBOURHOODS } from './data/south-east';
import { CENTRAL_NEIGHBOURHOODS } from './data/central';
import { SALT_LAKE_NEW_TOWN_NEIGHBOURHOODS } from './data/salt-lake-new-town';
import { NORTH_NEIGHBOURHOODS } from './data/north';
import { X_SOUTH_1_NEIGHBOURHOODS } from './data/x-south-1';
import { X_SOUTH_2_NEIGHBOURHOODS } from './data/x-south-2';
import { X_SOUTH_EAST_1_NEIGHBOURHOODS } from './data/x-south-east-1';
import { X_CENTRAL_1_NEIGHBOURHOODS } from './data/x-central-1';
import { X_EAST_1_NEIGHBOURHOODS } from './data/x-east-1';
import { X_SALT_LAKE_NEW_TOWN_1_NEIGHBOURHOODS } from './data/x-salt-lake-new-town-1';
import { X_SALT_LAKE_NEW_TOWN_2_NEIGHBOURHOODS } from './data/x-salt-lake-new-town-2';
import { X_NORTH_1_NEIGHBOURHOODS } from './data/x-north-1';
import { SIL_CENTRAL_1_NEIGHBOURHOODS } from './data/sil-central-1';
import { SIL_CENTRAL_2_NEIGHBOURHOODS } from './data/sil-central-2';
import { SIL_NORTH_1_NEIGHBOURHOODS } from './data/sil-north-1';
import { SIL_WEST_EAST_1_NEIGHBOURHOODS } from './data/sil-west-east-1';

export type {
  NeighbourhoodData,
  HomeType,
  KolkataZone,
  SiliguriZone,
  NeighbourhoodZone,
} from './types';
export { NEIGHBOURHOOD_PLAN } from './plan';

export const NEIGHBOURHOODS: NeighbourhoodData[] = [
  ...SOUTH_1_NEIGHBOURHOODS,
  ...SOUTH_2_NEIGHBOURHOODS,
  ...SOUTH_EAST_NEIGHBOURHOODS,
  ...CENTRAL_NEIGHBOURHOODS,
  ...SALT_LAKE_NEW_TOWN_NEIGHBOURHOODS,
  ...NORTH_NEIGHBOURHOODS,
  ...X_SOUTH_1_NEIGHBOURHOODS,
  ...X_SOUTH_2_NEIGHBOURHOODS,
  ...X_SOUTH_EAST_1_NEIGHBOURHOODS,
  ...X_CENTRAL_1_NEIGHBOURHOODS,
  ...X_EAST_1_NEIGHBOURHOODS,
  ...X_SALT_LAKE_NEW_TOWN_1_NEIGHBOURHOODS,
  ...X_SALT_LAKE_NEW_TOWN_2_NEIGHBOURHOODS,
  ...X_NORTH_1_NEIGHBOURHOODS,
  ...SIL_CENTRAL_1_NEIGHBOURHOODS,
  ...SIL_CENTRAL_2_NEIGHBOURHOODS,
  ...SIL_NORTH_1_NEIGHBOURHOODS,
  ...SIL_WEST_EAST_1_NEIGHBOURHOODS,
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
