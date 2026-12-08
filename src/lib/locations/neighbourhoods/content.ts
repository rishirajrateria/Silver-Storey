import type { NeighbourhoodData, KolkataZone } from './types';
import { NEIGHBOURHOODS, neighbourhoodsInCity } from './index';
import { cityPricingNote } from '../content';
import type { CityData } from '../types';

/** The order zones are shown in wherever neighbourhoods are grouped. */
export const ZONE_ORDER: KolkataZone[] = [
  'South Kolkata',
  'South-East Kolkata',
  'Central Kolkata',
  'East Kolkata',
  'Salt Lake and New Town',
  'North Kolkata',
];

export function neighbourhoodTitle(n: NeighbourhoodData): string {
  return `Interior Designers in ${n.name}, Kolkata`;
}

export function neighbourhoodMetaTitle(n: NeighbourhoodData): string {
  return `${neighbourhoodTitle(n)} | Silver Storey`;
}

/**
 * The description is the entry's own summary (the place-specific sentence),
 * never a swapped template; fitDescription trims it to the SERP width.
 */
export function neighbourhoodMetaDescription(n: NeighbourhoodData): string {
  return n.summary;
}

/** Neighbourhoods of a city grouped by zone, in display order, empty zones dropped. */
export function neighbourhoodsByZone(
  citySlug: string,
): { zone: KolkataZone; items: NeighbourhoodData[] }[] {
  const all = neighbourhoodsInCity(citySlug);
  return ZONE_ORDER.map((zone) => ({
    zone,
    items: all
      .filter((n) => n.zone === zone)
      .sort((a, b) => a.name.localeCompare(b.name)),
  })).filter((g) => g.items.length > 0);
}

/** Resolve `nearby` slugs to entries that actually exist. */
export function nearbyNeighbourhoods(
  n: NeighbourhoodData,
): NeighbourhoodData[] {
  return n.nearby
    .map((s) => NEIGHBOURHOODS.find((x) => x.slug === s))
    .filter((x): x is NeighbourhoodData => Boolean(x) && x!.slug !== n.slug);
}

/**
 * The cost section reuses the city price book. A neighbourhood never has a
 * price of its own, so the note says so plainly before the table is read.
 */
export function neighbourhoodPricingNote(
  n: NeighbourhoodData,
  kolkata: CityData,
): string {
  return `These are our Kolkata baseline figures, shown here for orientation; they are not a price for ${n.name} specifically. Your itemised quote reflects the actual building, the access to it and the scope you approve. ${cityPricingNote(kolkata)}`;
}
