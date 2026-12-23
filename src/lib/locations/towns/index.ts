import { TOWNS_1 } from './data/t1';
import { TOWNS_2 } from './data/t2';
import { TOWNS_3 } from './data/t3';
import { TOWNS_4 } from './data/t4';
import { TOWNS_5 } from './data/t5';
import { TOWNS_6 } from './data/t6';
import { TOWNS_7 } from './data/t7';
import { TOWNS_8 } from './data/t8';
import { TOWNS_9 } from './data/t9';
import type { CityData, TownData } from '../types';

export type { TownData } from '../types';
export { TOWN_PLAN } from './plan';

export const TOWNS: TownData[] = [
  ...TOWNS_1,
  ...TOWNS_2,
  ...TOWNS_3,
  ...TOWNS_4,
  ...TOWNS_5,
  ...TOWNS_6,
  ...TOWNS_7,
  ...TOWNS_8,
  ...TOWNS_9,
];

/** The legacy city shape every existing helper expects. Towns price at the Kolkata baseline. */
export function townToCity(t: TownData): CityData {
  return {
    slug: t.slug,
    name: t.name,
    state: 'west-bengal',
    district: t.district,
    tier: 3,
    localities: t.profile.localities,
    landmarks: t.profile.landmarks,
    climate: t.climate,
    housing: t.housing,
    housingNote: t.profile.housing,
    styleNote: t.profile.style,
    priceIndex: 1,
    nearby: t.nearby,
    geo: t.geo,
    profile: t.profile,
  };
}
