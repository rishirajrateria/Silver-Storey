import type { NeighbourhoodData, NeighbourhoodZone } from './types';
import { NEIGHBOURHOODS, neighbourhoodsInCity } from './index';
import { composeDescription, placeTitle } from '../meta';

/** Display names of the cities that have neighbourhood pages. */
export const NEIGHBOURHOOD_CITY_NAMES: Record<string, string> = {
  kolkata: 'Kolkata',
  siliguri: 'Siliguri',
};

/** The name of the city a neighbourhood belongs to, read from its data. */
export function cityNameOf(n: Pick<NeighbourhoodData, 'city'>): string {
  return NEIGHBOURHOOD_CITY_NAMES[n.city] ?? n.city;
}

/** The order zones are shown in wherever a city's neighbourhoods are grouped. */
export const ZONE_ORDER_BY_CITY: Record<string, NeighbourhoodZone[]> = {
  kolkata: [
    'South Kolkata',
    'South-East Kolkata',
    'Central Kolkata',
    'East Kolkata',
    'Salt Lake and New Town',
    'North Kolkata',
  ],
  siliguri: [
    'Central Siliguri',
    'North Siliguri',
    'West Siliguri',
    'East Siliguri',
  ],
};

/** Kolkata's order, kept for callers that predate the second city. */
export const ZONE_ORDER = ZONE_ORDER_BY_CITY.kolkata;

/**
 * The H1 and the title core. Sibling pages (Salt Lake sectors, New Town
 * action areas) carry a short qualifier so they differ by more than a number.
 */
export function neighbourhoodTitle(n: NeighbourhoodData): string {
  const q = n.qualifier ? ` (${n.qualifier})` : '';
  return `Interior Designers in ${n.name}${q}, ${cityNameOf(n)}`;
}

/** The brand is dropped before "Kolkata" or the place is ever cut. */
export function neighbourhoodMetaTitle(n: NeighbourhoodData): string {
  return placeTitle(neighbourhoodTitle(n));
}

/** Lead, one clause fitted from the summary, fixed differentiator. */
export function neighbourhoodMetaDescription(n: NeighbourhoodData): string {
  return composeDescription({
    lead: `Interior designers in ${n.name}, ${cityNameOf(n)}.`,
    source: n.summary,
    key: `/${n.city}/${n.slug}`,
  });
}

/** Neighbourhoods of a city grouped by zone, in display order, empty zones dropped. */
export function neighbourhoodsByZone(
  citySlug: string,
): { zone: NeighbourhoodZone; items: NeighbourhoodData[] }[] {
  const all = neighbourhoodsInCity(citySlug);
  return (ZONE_ORDER_BY_CITY[citySlug] ?? [])
    .map((zone) => ({
      zone,
      items: all
        .filter((n) => n.zone === zone)
        .sort((a, b) => a.name.localeCompare(b.name)),
    }))
    .filter((g) => g.items.length > 0);
}

/** Resolve `nearby` slugs to entries that exist in the same city. */
export function nearbyNeighbourhoods(
  n: NeighbourhoodData,
): NeighbourhoodData[] {
  return n.nearby
    .map((s) => NEIGHBOURHOODS.find((x) => x.slug === s && x.city === n.city))
    .filter((x): x is NeighbourhoodData => Boolean(x) && x!.slug !== n.slug);
}

/**
 * The cost section reuses the Kolkata price book in every city. A
 * neighbourhood never has a price of its own, so the note says so plainly
 * before the table is read; outside Kolkata it also says transport and site
 * access are itemised in the quote.
 */
export function neighbourhoodPricingNote(n: NeighbourhoodData): string {
  if (n.city !== 'kolkata')
    return `Kolkata price guide, for orientation only. These figures are the Kolkata baseline, not a separate price for ${n.name} or ${cityNameOf(n)}: your quote is itemised for the actual building, and transport and site access from Kolkata are itemised in it.`;
  return `Kolkata price guide, for orientation only. These figures are the Kolkata baseline, not a separate price for ${n.name}: your quote is itemised for the actual building.`;
}

/** Heading above the neighbourhood's price table. */
export function neighbourhoodPricingTitle(n: NeighbourhoodData): string {
  return n.city === 'kolkata'
    ? `Kolkata price guide (applies to ${n.name})`
    : `Indicative costs (Kolkata baseline) for ${n.name}`;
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

/** Siliguri's counterpart: its best-known addresses, an editorial list. */
export const SILIGURI_HUB_NEIGHBOURHOOD_SLUGS = [
  'hill-cart-road',
  'sevoke-road',
  'pradhan-nagar',
  'matigara',
  'bagdogra',
  'champasari',
  'siliguri-junction',
  'uttorayan',
];

function pick(slugs: string[], city: string): NeighbourhoodData[] {
  return slugs
    .map((s) => NEIGHBOURHOODS.find((n) => n.slug === s && n.city === city))
    .filter((n): n is NeighbourhoodData => Boolean(n));
}

export function hubNeighbourhoods(): NeighbourhoodData[] {
  return pick(HUB_NEIGHBOURHOOD_SLUGS, 'kolkata');
}

export function siliguriHubNeighbourhoods(): NeighbourhoodData[] {
  return pick(SILIGURI_HUB_NEIGHBOURHOOD_SLUGS, 'siliguri');
}

/** In-page anchor of a zone's group on the Kolkata page. */
export function zoneAnchor(zone: NeighbourhoodZone): string {
  return `zone-${zone
    .toLowerCase()
    .replace(/[^a-z]+/g, '-')
    .replace(/^-|-$/g, '')}`;
}
