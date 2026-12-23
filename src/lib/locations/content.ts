import type { CityData, StateData } from './types';
import type { FAQ } from '@/lib/seo/schema';
import { SITE } from '@/lib/seo/site';
import { SCOPES } from '@/lib/estimate';
import { composeDescription, placeTitle } from './meta';

/* ────────────────────────────────────────────────────────────────────────── */
/* Formatting                                                                 */
/* ────────────────────────────────────────────────────────────────────────── */

/** ₹ formatting in Indian lakh/crore style: 140000 → "₹1.4 L", 25000000 → "₹2.5 Cr". */
export function formatINR(n: number): string {
  if (n >= 1_00_00_000) {
    const cr = n / 1_00_00_000;
    return `₹${trim(cr)} Cr`;
  }
  if (n >= 1_00_000) {
    const l = n / 1_00_000;
    return `₹${trim(l)} L`;
  }
  return `₹${n.toLocaleString('en-IN')}`;
}
function trim(x: number) {
  const s = (Math.round(x * 10) / 10).toFixed(1);
  return s.endsWith('.0') ? s.slice(0, -2) : s;
}

export function joinList(items: string[], max = items.length): string {
  const list = items.slice(0, max);
  if (list.length <= 1) return list.join('');
  return `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`;
}

/**
 * Lower-cases a name for use mid-sentence without mangling acronyms:
 * "1BHK Interiors" → "1BHK interiors", "BWP plywood or HDHMR" stays as is.
 * A plain toLowerCase() produced "bhk", "hdhmr" and "ss-304" on thousands
 * of pages.
 */
export function lowerName(name: string): string {
  return name
    .split(' ')
    .map((w) => (/[A-Z]{2,}/.test(w) ? w : w.toLowerCase()))
    .join(' ');
}

/** Head office and home market — the only place the studio claims a local presence. */
export const HQ_CITY_SLUG = 'kolkata';
export const HQ_STATE_SLUG = 'west-bengal';

/** "Monday–Saturday, 10:00–19:00" from the structured opening hours. */
export function openingHoursLabel(): string {
  return SITE.openingHours
    .map((h) => {
      const days =
        h.days.length > 1
          ? `${h.days[0]}–${h.days[h.days.length - 1]}`
          : h.days[0];
      return `${days}, ${h.opens}–${h.closes}`;
    })
    .join('; ');
}

/** Same query URL the LocalBusiness `hasMap` carries, for a visible link. */
export function studioMapUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${SITE.name} ${SITE.address.street} ${SITE.address.city} ${SITE.address.postalCode}`,
  )}`;
}

/* ────────────────────────────────────────────────────────────────────────── */
/* Price book (Kolkata baseline, from the estimator's SCOPES)                 */
/* ────────────────────────────────────────────────────────────────────────── */

/** Which service page explains each estimator scope. */
const SERVICE_FOR_SCOPE: Record<string, string> = {
  kitchen: 'modular-kitchen',
  bedroom: 'bedroom-interiors',
  living: 'living-room-interiors',
  bathroom: 'bathroom-interiors',
  '1bhk': '1bhk-interior-design',
  '2bhk': '2bhk-interior-design',
  '3bhk': '3bhk-interior-design',
  '4bhk': '4bhk-interior-design',
  villa: 'villa-interior-design',
};

const PRICE_ORDER = [
  'kitchen',
  'bedroom',
  'living',
  'bathroom',
  '1bhk',
  '2bhk',
  '3bhk',
  '4bhk',
  'villa',
];

export type PriceRow = {
  key: string;
  label: string;
  from: number;
  to: number;
  serviceSlug: string;
};

/** The single price book: the estimator's scopes, in page order. */
export const BASE_PRICING: PriceRow[] = PRICE_ORDER.map((key) => {
  const s = SCOPES.find((x) => x.key === key)!;
  return {
    key,
    label: s.label,
    from: s.from,
    to: s.to,
    serviceSlug: SERVICE_FOR_SCOPE[key],
  };
});

/** Every place is priced from the Kolkata baseline; there is no per-place price. */
/**
 * The price book. Every West Bengal city and town is quoted on the Kolkata
 * baseline; transport and installation travel are itemised separately. The
 * optional city argument is accepted for callers written for per-city
 * indices and has no effect.
 */
export function cityPricing(city?: Pick<CityData, 'slug'>): PriceRow[] {
  void city;
  return BASE_PRICING;
}

/** A price-book figure for a city: the Kolkata baseline, unchanged. */
export function cityPrice(
  baseINR: number,
  city?: Pick<CityData, 'slug'>,
): number {
  void city;
  return baseINR;
}

export function priceRow(key: string): PriceRow {
  return BASE_PRICING.find((r) => r.key === key)!;
}

/**
 * The pricing-table footnote: these are Kolkata figures and the quote for any
 * other building is itemised for that building.
 */
export function cityPricingNote(city: Pick<CityData, 'slug' | 'name'>) {
  return city.slug === HQ_CITY_SLUG
    ? 'Kolkata baseline: these figures are the typical range for a Kolkata home. Your quote is itemised for the actual building, its access and the scope you approve. Design and 3D visualisation are free.'
    : `Figures are the Kolkata baseline: we do not keep a separate price list for ${city.name}. Your quote is itemised for the actual building, and transport and site access for towns far from Kolkata are itemised in it.`;
}

/** Heading of the cost block: it says whose prices the table shows. */
export function cityPricingTitle(city: Pick<CityData, 'slug' | 'name'>) {
  return city.slug === HQ_CITY_SLUG
    ? 'Interior design cost in Kolkata'
    : `Indicative costs (Kolkata baseline) for a ${city.name} home`;
}

/* ────────────────────────────────────────────────────────────────────────── */
/* City and town titles and metadata                                          */
/* ────────────────────────────────────────────────────────────────────────── */

export function cityTitle(city: CityData) {
  return `Interior Designers in ${city.name}`;
}

export function cityMetaTitle(city: CityData) {
  return placeTitle(cityTitle(city));
}

/**
 * Kolkata and every town: "Interior designers in X" lead, one clause fitted
 * from the profile summary at a boundary, and the fixed differentiator.
 * Between 120 and 155 characters and never ends on an ellipsis.
 */
export function cityMetaDescription(city: CityData) {
  if (city.slug === HQ_CITY_SLUG)
    return composeDescription({
      lead: 'Interior designers in Kolkata, with our own head office and workshop in Tangra.',
      key: `/${city.slug}`,
    });
  const where =
    city.district && city.district !== city.name
      ? `${city.name}, ${city.district} district`
      : city.name;
  return composeDescription({
    lead: [
      `Interior designers in ${where}.`,
      `Interior designers in ${city.name}.`,
    ],
    source: city.profile?.summary ?? city.housingNote,
    key: `/${city.slug}`,
  });
}

/** The sentence under the breadcrumb on a city or town page. */
export function cityHeroSubtitle(city: CityData) {
  return city.profile?.summary ?? city.housingNote;
}

/** Heading for the section that turns a profile's `conditions` into specification advice. */
export function cityConditionsTitle(city: CityData) {
  return `What we specify in ${city.name}`;
}

/* ────────────────────────────────────────────────────────────────────────── */
/* State copy                                                                 */
/* ────────────────────────────────────────────────────────────────────────── */

export function stateTitle(state: StateData) {
  return `Interior Designers in ${state.name}`;
}

export function stateMetaTitle(state: StateData) {
  return placeTitle(stateTitle(state));
}

export function stateMetaDescription(state: StateData) {
  return composeDescription({
    lead: `Interior designers in Kolkata and ${state.name}.`,
    source:
      'Our head office and workshop are in Tangra, with a page for every Kolkata neighbourhood, town and district we take up',
    key: `/${state.slug}`,
  });
}

/** The paragraph under "How we work in West Bengal". */
export function stateHowWeWork(state: StateData): string {
  return `Our head office and manufacturing workshop are in Tangra, Kolkata. Projects in ${state.name} are measured on site, designed in 3D, built in the workshop and installed on site. The further a site is from Kolkata, the more carefully visits and deliveries are planned around it.`;
}

export function stateFaqs(state: StateData): FAQ[] {
  const kitchen = priceRow('kitchen');
  const two = priceRow('2bhk');
  return [
    {
      question: `Which parts of ${state.name} do you take up projects in?`,
      answer: `Kolkata first, including its neighbourhoods from Tollygunge and Garia to Salt Lake, New Town and Dum Dum, then the cities and towns listed on this page, grouped by district. If your town is not listed, ask us: we look at the site, the distance and the scope before agreeing.`,
    },
    {
      question: `How much does interior design cost in ${state.name}?`,
      answer: `We work from one Kolkata price book. Modular kitchens start around ${formatINR(kitchen.from)} and a 2BHK full-home package around ${formatINR(two.from)}. We do not keep a separate price for each town: the quote is itemised for your actual building, its access and the scope you approve.`,
    },
    {
      question: `Do you work outside Kolkata?`,
      answer: `Yes. Kolkata is the home market, with the head office and workshop in Tangra, and we take up projects in the towns and districts of ${state.name}. Site measurement, 3D design and itemised estimate come first, and the estimate says plainly what the distance adds, if anything.`,
    },
    {
      question: `Is the 3D design and site visit free in ${state.name}?`,
      answer: `Consultation, site measurement, the itemised estimate and 3D visualisation are free. A small booking token unlocks detailed design, and the 50% advance is due at contract signing, after you approve the design.`,
    },
    {
      question: `What warranty do you give on interiors in ${state.name}?`,
      answer: `Every project carries a 10-year warranty on modular components and workmanship, using branded materials. The full terms are on our Terms and Conditions page.`,
    },
    {
      question: `How do I book a consultation?`,
      answer: `Call or WhatsApp ${SITE.phoneDisplay}, email ${SITE.email}, or book a free consultation online, and we will arrange a site visit or a video call.`,
    },
  ];
}
