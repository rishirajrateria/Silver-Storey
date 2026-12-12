import type { FAQ } from '@/lib/seo/schema';

export type KolkataZone =
  | 'South Kolkata'
  | 'South-East Kolkata'
  | 'Central Kolkata'
  | 'East Kolkata'
  | 'Salt Lake and New Town'
  | 'North Kolkata';

export type SiliguriZone =
  | 'Central Siliguri'
  | 'North Siliguri'
  | 'West Siliguri'
  | 'East Siliguri';

/** Zone of whichever city the neighbourhood belongs to. */
export type NeighbourhoodZone = KolkataZone | SiliguriZone;

export interface HomeType {
  /** e.g. "1970s cooperative flat", "Gated-township 3BHK". */
  type: string;
  /** Typical carpet area as a range, e.g. "900–1,300 sq ft (2–3 BHK)". */
  size: string;
  /** One sentence on what owners of this home type usually ask us for. */
  note: string;
}

/**
 * One page per Kolkata neighbourhood. Every field is read straight into the
 * page, so each one must say something true about THIS place that would not
 * fit another neighbourhood. Nothing here may be invented: no projects, no
 * clients, no per-area prices, no awards, no statistics.
 */
export interface NeighbourhoodData {
  slug: string;
  /** Display name, e.g. "Ballygunge". */
  name: string;
  city: 'kolkata' | 'siliguri';
  zone: NeighbourhoodZone;
  /**
   * Short tag (under about 14 characters) added to the H1 and title of
   * sibling pages that would otherwise differ only by a number, e.g.
   * "Karunamoyee". Use only a fact the entry itself states.
   */
  qualifier?: string;
  /**
   * Optional one-sentence contrast with a sibling page, using only facts the
   * two entries state. Rendered as "How this differs from {sibling}".
   */
  differsFrom?: { slug: string; text: string };
  /** Where it is and what it is known for. 25–45 words. */
  summary: string;
  /** The housing stock: eras, building types, typical ownership. 50–90 words. */
  housingStock: string;
  /** 2–4 distinct home types found here. */
  homes: HomeType[];
  /** 3–5 interior briefs typical of this area, 12–30 words each. */
  briefs: string[];
  /** Access, parking, lifts and society rules to plan around. 40–80 words. Hedge what varies by building. */
  access: string;
  /** The design sensibility that suits the area. 30–60 words. */
  style: string;
  /** 1–5 real, well-known landmarks in or beside the area. Never pad. */
  landmarks: string[];
  /** Slugs of 3–5 neighbouring neighbourhoods that exist in the plan. */
  nearby: string[];
  /** Exactly 3 questions a resident of THIS area would ask. Answers 35–70 words. */
  faqs: FAQ[];
  /** Approximate centre, 3 decimal places. Omit if unsure. */
  geo?: { lat: number; lng: number };
  /** Postal PIN codes. Include only those you are certain of; otherwise omit. */
  pin?: string[];
}
