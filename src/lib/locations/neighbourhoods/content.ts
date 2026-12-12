import type { NeighbourhoodData, KolkataZone } from './types';
import { NEIGHBOURHOODS, neighbourhoodsInCity } from './index';
import { composeDescription, placeTitle } from '../meta';

/** The order zones are shown in wherever neighbourhoods are grouped. */
export const ZONE_ORDER: KolkataZone[] = [
  'South Kolkata',
  'South-East Kolkata',
  'Central Kolkata',
  'East Kolkata',
  'Salt Lake and New Town',
  'North Kolkata',
];

/**
 * The H1 and the title core. Sibling pages (Salt Lake sectors, New Town
 * action areas) carry a short qualifier so they differ by more than a number.
 */
export function neighbourhoodTitle(n: NeighbourhoodData): string {
  const q = n.qualifier ? ` (${n.qualifier})` : '';
  return `Interior Designers in ${n.name}${q}, Kolkata`;
}

/** The brand is dropped before "Kolkata" or the place is ever cut. */
export function neighbourhoodMetaTitle(n: NeighbourhoodData): string {
  return placeTitle(neighbourhoodTitle(n));
}

/** Lead, one clause fitted from the summary, fixed differentiator. */
export function neighbourhoodMetaDescription(n: NeighbourhoodData): string {
  return composeDescription({
    lead: `Interior designers in ${n.name}, Kolkata.`,
    source: n.summary,
    key: `/kolkata/${n.slug}`,
  });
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
 * The cost section reuses the Kolkata price book. A neighbourhood never has a
 * price of its own, so the note says so plainly before the table is read.
 */
export function neighbourhoodPricingNote(n: NeighbourhoodData): string {
  return `Kolkata price guide, for orientation only. These figures are the Kolkata baseline, not a separate price for ${n.name}: your quote is itemised for the actual building.`;
}

/**
 * Well-known neighbourhoods the state hub names directly; the full grid lives
 * on the Kolkata page. A fixed, editorial list, not a search ranking.
 */
export const HUB_NEIGHBOURHOOD_SLUGS = [
  'ballygunge',
  'alipore',
  'jadavpur',
  'behala',
  'garia',
  'park-street',
  'salt-lake',
  'salt-lake-sector-v',
  'new-town',
  'rajarhat',
  'dum-dum',
  'shyambazar',
];

export function hubNeighbourhoods(): NeighbourhoodData[] {
  return HUB_NEIGHBOURHOOD_SLUGS.map((s) =>
    NEIGHBOURHOODS.find((n) => n.slug === s),
  ).filter((n): n is NeighbourhoodData => Boolean(n));
}

/** In-page anchor of a zone's group on the Kolkata page. */
export function zoneAnchor(zone: KolkataZone): string {
  return `zone-${zone
    .toLowerCase()
    .replace(/[^a-z]+/g, '-')
    .replace(/^-|-$/g, '')}`;
}
