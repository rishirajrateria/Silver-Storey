import type { FAQ } from '@/lib/seo/schema';
import { formatINR } from '@/lib/locations/content';
import {
  DESCRIPTION_MAX,
  DESCRIPTION_MIN,
  placeTitle,
} from '@/lib/locations/meta';
import type { ServiceData } from './index';
import type { KolkataServiceContent } from './kolkata';

const tokens = (s: string) =>
  new Set(
    s
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2),
  );

function similar(a: string, b: string): boolean {
  const x = tokens(a);
  const y = tokens(b);
  if (!x.size || !y.size) return false;
  let inter = 0;
  for (const w of x) if (y.has(w)) inter++;
  return inter / (x.size + y.size - inter) >= 0.6;
}

/** Generic questions worth repeating on the Kolkata page, in priority order. */
const GENERIC_WORTH_KEEPING = [
  /how long|how much time|take\b/i,
  /warranty|cover/i,
];

/**
 * The five Kolkata questions, then at most two of the service's own generic
 * questions that add something the Kolkata set does not cover (how long it
 * takes, what the warranty covers). The rest of the generic FAQs stay on the
 * generic page, so the two pages no longer repeat each other word for word.
 */
export function serviceCityFaqs(
  service: ServiceData,
  content: KolkataServiceContent,
): FAQ[] {
  const out: FAQ[] = [...content.faqs];
  let extra = 0;
  for (const re of GENERIC_WORTH_KEEPING) {
    if (extra >= 2) break;
    const f = service.faqs.find(
      (g) =>
        re.test(g.question) &&
        !/\bin india\b/i.test(g.question) &&
        !out.some((o) => similar(o.question, g.question)),
    );
    if (f) {
      out.push(f);
      extra++;
    }
  }
  return out;
}

export const kolkataServiceFaqs = serviceCityFaqs;

/** The phrase searchers use for each service, led by the service name. */
const TITLE_LEAD: Record<string, string> = {
  'full-home-interiors': 'Full Home Interior Design',
  'modular-kitchen': 'Modular Kitchen Design',
  'living-room-interiors': 'Living Room Interior Design',
  'bedroom-interiors': 'Bedroom Interior Design',
  'bathroom-interiors': 'Bathroom Interior Design',
  'dining-room-interiors': 'Dining Room Interior Design',
  'home-office-interiors': 'Home Office Interior Design',
  'wardrobe-design': 'Wardrobe Design',
  'false-ceiling-design': 'False Ceiling Design',
  '1bhk-interior-design': '1BHK Interior Design',
  '2bhk-interior-design': '2BHK Interior Design',
  '3bhk-interior-design': '3BHK Interior Design',
  '4bhk-interior-design': '4BHK Interior Design',
  'villa-interior-design': 'Villa Interior Design',
  'commercial-office-interiors': 'Office Interior Design',
  'retail-store-interiors': 'Retail Store Interior Design',
  'restaurant-cafe-interiors': 'Restaurant and Café Interior Design',
  'kids-room-interiors': 'Kids Room Interior Design',
  'pooja-room-design': 'Pooja Room Design',
  'luxury-interior-design': 'Luxury Interior Design',
  'renovation-remodeling': 'Home Renovation',
};

/** One local specific per service, then the price and a site-fact closer. */
const DESC_HOOK: Record<string, string> = {
  'full-home-interiors': 'one team for flats and houses',
  'modular-kitchen': 'built for fish-and-fry cooking and monsoon damp',
  'living-room-interiors': 'for guest-heavy rooms and humid weather',
  'bedroom-interiors': 'wardrobes and finishes for monsoon damp',
  'bathroom-interiors': 'waterproofing first, for old and new buildings',
  'dining-room-interiors': 'planned around Bengali family meals',
  'home-office-interiors': 'quiet work corners for Kolkata flats',
  'wardrobe-design': 'saree storage and damp-resistant boards',
  'false-ceiling-design': 'gypsum and POP ceilings for monsoon-heavy flats',
  '1bhk-interior-design': 'storage and ventilation for compact flats',
  '2bhk-interior-design': 'complete packages for Kolkata 2BHK flats',
  '3bhk-interior-design': 'complete packages for family flats',
  '4bhk-interior-design': 'duplexes and large flats under a principal designer',
  'villa-interior-design': 'bungalows and independent houses, old and new',
  'commercial-office-interiors':
    'fit-outs for Camac Street to Salt Lake offices',
  'retail-store-interiors': 'shop fit-outs for narrow Kolkata frontages',
  'restaurant-cafe-interiors': 'exhaust and licences planned in',
  'kids-room-interiors': 'safe, shared and growing-up rooms',
  'pooja-room-design': 'thakur ghar units for small and large flats',
  'luxury-interior-design': 'high-end finishes for humid Kolkata homes',
  'renovation-remodeling':
    'old flats and houses, with a condition survey first',
};

const CLOSER_HOME = 'free 3D design and 45-day delivery after sign-off';
const CLOSER_FREE = 'free 3D design and an itemised quote';
const CLOSER_BY_SLUG: Record<string, string> = {
  'commercial-office-interiors': CLOSER_FREE,
  'retail-store-interiors': CLOSER_FREE,
  'restaurant-cafe-interiors': CLOSER_FREE,
  'false-ceiling-design': CLOSER_FREE,
  'renovation-remodeling': CLOSER_FREE,
  'villa-interior-design': CLOSER_FREE,
  '4bhk-interior-design': CLOSER_FREE,
  'luxury-interior-design': CLOSER_FREE,
  'bathroom-interiors': 'free 3D design and a 10-year warranty',
};

/** "Modular Kitchen Design" style lead used in the H1, title and schema. */
export function kolkataLead(service: ServiceData): string {
  return TITLE_LEAD[service.slug] ?? service.shortName;
}

/** One local specific per service for Siliguri, from site facts and hedged place facts only. */
const DESC_HOOK_SILIGURI: Record<string, string> = {
  'full-home-interiors': 'one team for flats and houses, led from Kolkata',
  'modular-kitchen': 'made in our Tangra workshop for heavy monsoon rain',
  'living-room-interiors': 'rooms planned for damp monsoons and cooler winters',
  'bedroom-interiors': 'wardrobes and finishes for heavy monsoon rain',
  'bathroom-interiors': 'waterproofing first, for a long wet season',
  'dining-room-interiors': 'tables and crockery units made in Tangra',
  'home-office-interiors': 'quiet work corners for Siliguri flats',
  'wardrobe-design': 'damp-resistant boards, tall units anchored',
  'false-ceiling-design': 'ceilings fixed properly in a high-seismic region',
  '1bhk-interior-design': 'storage and ventilation for compact flats',
  '2bhk-interior-design': 'complete packages for Siliguri 2BHK flats',
  '3bhk-interior-design': 'complete packages for family flats',
  '4bhk-interior-design': 'large flats and duplexes under one designer',
  'villa-interior-design': 'independent houses, with site visits planned ahead',
  'commercial-office-interiors': 'office fit-outs with visits planned ahead',
  'retail-store-interiors': 'shop fit-outs for a busy trading city',
  'restaurant-cafe-interiors': 'exhaust and licences planned in',
  'kids-room-interiors': 'safe, shared and growing-up rooms',
  'pooja-room-design': 'mandir units made in the Tangra workshop',
  'luxury-interior-design': 'high-end finishes, made in Tangra and trucked in',
  'renovation-remodeling': 'older houses, with a condition survey first',
};

export type ServiceCityKey = 'kolkata' | 'siliguri';

const CITY_NAME: Record<ServiceCityKey, string> = {
  kolkata: 'Kolkata',
  siliguri: 'Siliguri',
};

/** H1 for /services/{service}/{city}: "Modular Kitchen Design in Siliguri". */
export function serviceCityHeading(
  service: ServiceData,
  city: ServiceCityKey,
): string {
  return `${kolkataLead(service)} in ${CITY_NAME[city]}`;
}

/** Search title: the service and city first, brand last. */
export function serviceCityMetaTitle(
  service: ServiceData,
  city: ServiceCityKey,
): string {
  return placeTitle(serviceCityHeading(service, city));
}

/**
 * Search description: service and place first, one local specific, the
 * starting price from service data and a short differentiator. For Siliguri
 * the price is labelled as the Kolkata baseline.
 */
export function serviceCityMetaDescription(
  service: ServiceData,
  city: ServiceCityKey,
): string {
  const lead = serviceCityHeading(service, city);
  const hook =
    city === 'kolkata'
      ? DESC_HOOK[service.slug]
      : DESC_HOOK_SILIGURI[service.slug];
  const price = startingPriceLabel(service);
  const closer = CLOSER_BY_SLUG[service.slug] ?? CLOSER_HOME;
  const priceText = price?.replace(/ L$/, ' lakh');
  const baseline = city === 'siliguri' ? ' (Kolkata baseline)' : '';
  const build = (withHook: boolean, tail: string) => {
    const from = priceText
      ? ` From ${priceText}${baseline}, with ${tail}.`
      : ` With ${tail}.`;
    return `${lead}${withHook && hook ? `: ${hook}.` : '.'}${from}`;
  };
  // Longest first; the first one that fits the 120-155 window wins. Kolkata's
  // always fits the first, so only the longer Siliguri place name and the
  // "(Kolkata baseline)" label ever reach the shorter forms.
  const candidates = [
    build(true, closer),
    build(true, CLOSER_FREE),
    ...(city === 'siliguri'
      ? [
          `${build(false, closer)} We serve it from Kolkata.`,
          `${build(false, CLOSER_FREE)} We serve it from Kolkata.`,
        ]
      : []),
    build(false, closer),
    build(false, CLOSER_FREE),
  ];
  return (
    candidates.find(
      (c) => c.length >= DESCRIPTION_MIN && c.length <= DESCRIPTION_MAX,
    ) ?? candidates[candidates.length - 1]
  );
}

/** Eyebrow shown above the H1: price and the two facts that matter. */
export function serviceCityHeroFacts(
  service: ServiceData,
  city: ServiceCityKey,
): string {
  const price = startingPriceLabel(service);
  const parts = [
    price
      ? `From ${price.replace(/ L$/, ' lakh')}${city === 'siliguri' ? ' (Kolkata baseline)' : ''}`
      : undefined,
    'free 3D design',
    CLOSER_BY_SLUG[service.slug]
      ? 'itemised quote'
      : '45-day delivery after sign-off',
  ].filter(Boolean);
  return parts.join(' · ');
}

/** H1 for /services/{service}/kolkata. */
export const kolkataHeading = (service: ServiceData) =>
  serviceCityHeading(service, 'kolkata');

/** Search title for the Kolkata page. */
export const kolkataMetaTitle = (service: ServiceData) =>
  serviceCityMetaTitle(service, 'kolkata');

/** Search description for the Kolkata page. */
export const kolkataMetaDescription = (service: ServiceData) =>
  serviceCityMetaDescription(service, 'kolkata');

/** Eyebrow for the Kolkata page. */
export const kolkataHeroFacts = (service: ServiceData) =>
  serviceCityHeroFacts(service, 'kolkata');

/** Search title for /services/{service}: the service, then the market it covers. */
export function genericMetaTitle(service: ServiceData): string {
  for (const lead of [service.name, service.shortName]) {
    const t = `${lead} in West Bengal | Silver Storey`;
    if (t.length <= 62) return t;
  }
  return `${service.shortName} in West Bengal | Silver Storey`;
}

/**
 * Search description for /services/{service}: the service's own description
 * (which names Kolkata and a starting price), with the free-design line added
 * when the description does not already close on a studio fact.
 */
export function genericMetaDescription(service: ServiceData): string {
  const d = service.description;
  if (/free 3d|itemised|45 days|warranty/i.test(d)) return d;
  const withTail = `${d} Free 3D design.`;
  return withTail.length <= 155 ? withTail : d;
}

/** "From ₹1.4 L" style label; commercial work is priced per sq ft. */
export function startingPriceLabel(service: ServiceData): string | undefined {
  if (!service.startingPriceINR) return undefined;
  return service.category === 'commercial'
    ? `₹${service.startingPriceINR.toLocaleString('en-IN')} per sq ft`
    : formatINR(service.startingPriceINR);
}

/** The typical range label, from the service's own data. */
export function priceRangeLabel(service: ServiceData): string | undefined {
  if (!service.typicalRangeINR) return undefined;
  const [lo, hi] = service.typicalRangeINR;
  return service.category === 'commercial'
    ? `₹${lo.toLocaleString('en-IN')} – ₹${hi.toLocaleString('en-IN')} per sq ft`
    : `${formatINR(lo)} – ${formatINR(hi)}`;
}
