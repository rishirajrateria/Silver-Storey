import type { FAQ } from '@/lib/seo/schema';

/**
 * Kolkata-specific content for one service, rendered on /services/{service}/kolkata.
 * Original and specific to the service in Kolkata homes and offices: nothing here may
 * be reusable for another service or another city. No invented projects, clients, awards
 * or prices; any rupee figure must come from the service data in ../index.ts.
 */
export interface KolkataServiceContent {
  /** Service slug from ../index.ts. */
  slug: string;
  /** What this service means for a Kolkata buyer today. 40–60 words. */
  summary: string;
  /** Why Kolkata homes/offices shape this service: building age, humidity, flat sizes, society rules, climate, culture. 70–110 words. */
  whyKolkata: string;
  /** 4–6 briefs typical in Kolkata for THIS service, 14–30 words each. */
  briefs: string[];
  /** What to specify for Kolkata conditions: boards, finishes, hardware, waterproofing, ventilation. 70–110 words. */
  specification: string;
  /** What drives the cost of this service in Kolkata, in words (no new figures). 40–70 words. */
  costDrivers: string;
  /** Where in Kolkata demand for this service concentrates and why, using real neighbourhood names from the plan. 40–70 words. */
  where: string;
  /** Slugs of 4–8 neighbourhoods from src/lib/locations/neighbourhoods/plan.ts that best fit this service. */
  neighbourhoods: string[];
  /** Exactly 5 Kolkata-specific questions, answers 40–75 words. */
  faqs: FAQ[];
}
