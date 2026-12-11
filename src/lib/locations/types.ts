import type { FAQ } from '@/lib/seo/schema';

export type Region =
  | 'North'
  | 'South'
  | 'East'
  | 'West'
  | 'Central'
  | 'Northeast';

/**
 * Climate class drives the "materials & finishes" guidance on each page so the
 * advice is specific to the place rather than boilerplate.
 */
export type ClimateClass =
  | 'humid-coastal'
  | 'tropical-wet'
  | 'hot-dry'
  | 'composite'
  | 'cold-hill'
  | 'moderate';

export type HousingClass =
  | 'high-rise'
  | 'gated-villa'
  | 'independent'
  | 'heritage'
  | 'builder-floor'
  | 'row-house'
  | 'mixed';

/**
 * Original, place-specific content. Every field must be true of THIS place and
 * would not fit another. No invented projects, clients, prices or statistics.
 */
export interface PlaceProfile {
  /** What the place is and is known for. 30–50 words. */
  summary: string;
  /** Housing stock and who buys or renovates. 50–90 words. */
  housing: string;
  /** Climate, flooding, salinity, dust, building-age and site conditions that change what we specify. 45–80 words, concrete. */
  conditions: string;
  /** How a Kolkata studio serves it: approximate road distance/time from Kolkata (hedged), site visits, delivery from the Tangra workshop. 40–70 words. For Kolkata itself: how projects run from the Tangra head office and workshop. */
  logistics: string;
  /** 3–5 interior briefs typical here, 12–30 words each. */
  briefs: string[];
  /** The design sensibility that suits the place. 30–55 words. */
  style: string;
  /** 1–4 real landmarks or heritage sites. Never pad. */
  landmarks: string[];
  /** 3–8 real localities, wards or neighbourhoods inside it. */
  localities: string[];
  /** Exactly 4 questions a resident of THIS place would ask. Answers 35–70 words. */
  faqs: FAQ[];
}

/** A West Bengal town page. Converted to CityData by the towns registry. */
export interface TownData {
  slug: string;
  name: string;
  /** District name exactly as in states.ts, e.g. "North 24 Parganas". */
  district: string;
  climate: ClimateClass;
  housing: HousingClass[];
  /** Slugs of 2–5 nearby town or city pages (any slug in the towns plan or the existing West Bengal cities). */
  nearby: string[];
  /** Approximate centre, 3 decimals. */
  geo: { lat: number; lng: number };
  profile: PlaceProfile;
}

export interface StateData {
  slug: string;
  name: string;
  kind: 'state' | 'ut';
  capital: string;
  region: Region;
  /** Full district list (text coverage; links only where a city page exists). */
  districts: string[];
  /** Two or three sentences that are genuinely specific to this state. */
  intro: string;
  /** State-specific design considerations. */
  designNotes: string[];
  /** Local language(s) our team communicates in beyond English/Hindi. */
  languages?: string[];
}

export interface CityData {
  slug: string;
  name: string;
  state: string;
  district?: string;
  tier: 1 | 2 | 3;
  aka?: string[];
  /** Real neighbourhoods/localities where projects are typically located. */
  localities: string[];
  landmarks?: string[];
  climate: ClimateClass;
  housing: HousingClass[];
  /** One or two sentences on the city's housing stock and buyer profile. */
  housingNote: string;
  /** One or two sentences on the local design sensibility / heritage. */
  styleNote: string;
  /** Optional note about local material markets, vendors or logistics. */
  marketNote?: string;
  /** Relative cost multiplier (1 = Kolkata baseline). Keep within 0.85–1.2. */
  priceIndex: number;
  /** Slugs of nearby cities for internal linking. */
  nearby: string[];
  /** Approximate coordinates for LocalBusiness.areaServed / GeoCircle. */
  geo?: { lat: number; lng: number };
  /** Original place-specific content; rendered on the page when present. */
  profile?: PlaceProfile;
}
