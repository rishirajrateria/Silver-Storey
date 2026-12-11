import type { FAQ } from '@/lib/seo/schema';

/**
 * One page per West Bengal district that has no city page of its own.
 * (Districts that share a name with a city page — Howrah, Darjeeling,
 * Jalpaiguri, Kolkata, the two Bardhamans — are served by that city page.)
 * Nothing here may be invented: no projects, clients, per-district prices,
 * awards or statistics.
 */
export interface DistrictData {
  slug: string;
  name: string;
  /** District headquarters / main town. */
  headquarters: string;
  /** Other real towns people would search for, 4–8. */
  towns: string[];
  /** What the district is like and known for. 30–50 words. */
  summary: string;
  /** Housing stock and who buys/renovates: town flats, ancestral homes, new apartments. 50–90 words. */
  housing: string;
  /** Climate and site conditions that change what we specify (humidity, salinity, flooding, cold, dust). 45–80 words, concrete. */
  conditions: string;
  /** How we serve it from our Kolkata workshop: approximate road distance/time from Kolkata, how site visits and delivery work. 40–70 words, hedge distances ("about", "roughly"). */
  logistics: string;
  /** 3–5 typical interior briefs here, 12–30 words each. */
  briefs: string[];
  /** The design sensibility that suits the district (local heritage, crafts, climate). 30–55 words. */
  style: string;
  /** 1–4 real landmarks or heritage sites. Never pad. */
  landmarks: string[];
  /** Slugs of 2–4 EXISTING city pages (see src/lib/locations/cities/east.ts) that are nearby. */
  nearbyCities: string[];
  /** Exactly 3 questions a resident of THIS district would ask. Answers 35–70 words. */
  faqs: FAQ[];
  /** Approximate centre (district HQ), 3 decimals. Omit if unsure. */
  geo?: { lat: number; lng: number };
}
