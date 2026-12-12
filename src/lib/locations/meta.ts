import { SITE } from '@/lib/seo/site';

/**
 * Metadata helpers shared by every location page (Kolkata, hub, districts,
 * towns and neighbourhoods): one honest review date, one description
 * composer and one title builder, so no page invents its own.
 */

/**
 * The one date the location copy was last read through and corrected. Shown
 * as "Last reviewed" on every location page and emitted as `dateModified`.
 * Update it only when the content has really been reviewed again.
 */
export const LOCATIONS_LAST_REVIEWED = '2026-12-12';

/** "12 December 2026", fixed to UTC so the server and client agree. */
export function lastReviewedLabel(date: string = LOCATIONS_LAST_REVIEWED) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/* ────────────────────────────────────────────────────────────────────────── */
/* Descriptions                                                               */
/* ────────────────────────────────────────────────────────────────────────── */

export const DESCRIPTION_MIN = 120;
export const DESCRIPTION_MAX = 155;

/** The 45-day promise exactly as site.ts defines it. */
export const DELIVERY_PHRASE = `delivery within ${SITE.stats.deliveryDays} days of design sign-off`;

/**
 * Fixed differentiators, all drawn from site facts. Several lengths so the
 * composer can fill the 120–155 window; the starting one is rotated per page
 * so a family of pages does not read as one repeated line.
 */
const TAILS = [
  `Free 3D design, itemised quote, ${DELIVERY_PHRASE}.`,
  `Free 3D design, itemised quote and a ${SITE.warranty.termYears}-year warranty.`,
  `Itemised quote, free 3D design, ${SITE.warranty.termYears}-year warranty on modular work.`,
  'Free 3D design and itemised quote, built in our Tangra workshop.',
  `Free 3D design, itemised quote, ${SITE.warranty.termYears}-year warranty, Tangra workshop.`,
];

/** Used only when a long lead and clause leave no room for a full tail. */
const SHORT_TAILS = [
  'Free 3D design, itemised quote.',
  'Free 3D design and itemised quote.',
];

/** Used only when even the longest clause plus tail cannot reach the minimum. */
const LONG_TAILS = [
  `Free 3D design and an itemised quote, built in our Tangra workshop, with ${DELIVERY_PHRASE}.`,
  `Free 3D design, itemised quote, a ${SITE.warranty.termYears}-year warranty and ${DELIVERY_PHRASE}.`,
];

function hash(text: string): number {
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0;
  return h;
}

/** A clause must not end on a word that needs a following noun. */
const DANGLING =
  /\b(a|an|the|of|in|on|at|to|by|for|and|or|with|from|near|along|between|around|its|their|is|are|as|than|into|across|over|under|that|which|who|where|when|while|but|so|also|both|only|just|even|still|often|usually|mostly|has|have|was|were|be|been)$/i;

/** A clause says something about the place, so it needs a verb. */
const HAS_VERB =
  /\b(is|are|was|were|lies|lie|sits|sit|stands|runs|has|have|forms|holds|covers|spreads|rises|grew|spans|stretches|straddles|surrounds|mixes|combines|draws|serves|leads|links|carries|dates|houses|extends|overlooks|borders|began|became)\b/i;

const tidy = (s: string) =>
  s
    .replace(/\s+/g, ' ')
    .replace(/[\s,;:–—-]+$/, '')
    .trim();

/**
 * Clause candidates taken from a source text, longest first. Each ends at a
 * sentence end or at a comma, semicolon or dash — never mid-phrase — and is
 * returned without its final punctuation.
 */
export function clauseCandidates(source: string): string[] {
  const text = source.replace(/\s+/g, ' ').trim();
  if (!text) return [];
  const out = new Set<string>();
  const sentences = text.match(/[^.!?]+[.!?]+(?=\s|$)/g) ?? [text];
  let acc = '';
  for (const s of sentences) {
    acc = acc ? `${acc} ${s.trim()}` : s.trim();
    out.add(tidy(acc.replace(/[.!?]+$/, '')));
  }
  const pieces = sentences
    .slice(0, 1)
    .map((s) => tidy(s.replace(/[.!?]+$/, '')));
  for (const first of pieces)
    for (const m of first.matchAll(
      /[,;]\s|\s[–—]\s|\s(?=(?:along|beside|close to|next to|lying|running|known|lined|set|laid|made|home to|built|centred|located|made up|packed|crossed|shaped|spread|used|famous|popular|noted)\s)/g,
    )) {
      const cut = tidy(first.slice(0, m.index));
      if (
        cut.length >= 35 &&
        !/^(and|or|but)\b/i.test(first.slice((m.index ?? 0) + m[0].length)) &&
        !DANGLING.test(cut) &&
        HAS_VERB.test(cut)
      )
        out.add(cut);
    }
  return [...out]
    .filter((c) => c.length >= 35 && HAS_VERB.test(c))
    .sort((a, b) => b.length - a.length);
}

export type DescriptionInput = {
  /**
   * Place and "interior designers" phrase, e.g. "Interior designers in Taki."
   * Several leads may be given, most specific first: a shorter one is used
   * before the place's own clause is dropped.
   */
  lead: string | string[];
  /** Text the place-specific clause is fitted from (profile or summary). */
  source?: string;
  /** Stable key (usually the path) that rotates the differentiator. */
  key: string;
};

/**
 * Builds a 120–155 character description: lead + one clause fitted at a
 * boundary from the page's own text + a fixed differentiator. It never ends
 * on an ellipsis and always ends on a full stop.
 */
export function composeDescription({
  lead,
  source = '',
  key,
}: DescriptionInput): string {
  const leads = (Array.isArray(lead) ? lead : [lead]).map((l) => l.trim());
  const start = hash(key) % TAILS.length;
  const tails = TAILS.map((_, i) => TAILS[(start + i) % TAILS.length]);
  const clauses = clauseCandidates(source);
  const fits = (s: string) =>
    s.length >= DESCRIPTION_MIN && s.length <= DESCRIPTION_MAX;

  for (const head of leads) {
    for (const tail of [...tails, ...SHORT_TAILS]) {
      for (const clause of clauses) {
        const text = `${head} ${clause}. ${tail}`;
        if (fits(text)) return text;
      }
    }
  }
  const head = leads[leads.length - 1];
  for (const tail of [...tails, ...LONG_TAILS]) {
    const text = `${head} ${tail}`;
    if (fits(text)) return text;
  }
  // Last resort: the shortest clause with the shortest tail, trimmed to size.
  const short = clauses[clauses.length - 1];
  const text = short ? `${head} ${short}. ${TAILS[3]}` : `${head} ${TAILS[3]}`;
  return text;
}

/* ────────────────────────────────────────────────────────────────────────── */
/* Titles                                                                     */
/* ────────────────────────────────────────────────────────────────────────── */

/** Titles are kept to about this many characters; the brand goes first. */
export const TITLE_BUDGET = 62;

/**
 * Adds " | Silver Storey" only when the whole title still fits the budget.
 * The place name (and "Kolkata") always survives: the brand is what is
 * dropped, never the place.
 */
export function placeTitle(core: string, budget = TITLE_BUDGET): string {
  const withBrand = `${core} | ${SITE.name}`;
  return withBrand.length <= budget ? withBrand : core;
}

/* ────────────────────────────────────────────────────────────────────────── */
/* Answer-first copy                                                          */
/* ────────────────────────────────────────────────────────────────────────── */

const WHAT_IS_FREE =
  'Consultation, site measurement, the itemised estimate and 3D visualisation are free';

/**
 * The first thing a neighbourhood page says: what we do here and how it
 * works. Kolkata areas are served from the Tangra head office next door; any
 * other city is served from Kolkata, and says so plainly.
 */
export function neighbourhoodAnswer(
  name: string,
  cityName = 'Kolkata',
): string {
  if (cityName !== 'Kolkata')
    return `${SITE.name} is a Kolkata interior design studio with its workshop in Tangra. It designs and builds homes and offices in ${name}, ${cityName}, travelling from Kolkata, with no office in ${cityName}. ${WHAT_IS_FREE}, and ${DELIVERY_PHRASE}.`;
  return `${SITE.name} designs and builds homes and offices in ${name}, Kolkata, from its own workshop in Tangra. ${WHAT_IS_FREE}, and ${DELIVERY_PHRASE}.`;
}

/**
 * The Siliguri page's opening answer. Siliguri is served from Kolkata: the
 * studio has no office, showroom or team there, and the answer says so.
 */
export function siliguriAnswer(): string {
  return `${SITE.name} is a Kolkata interior design studio with its head office and workshop in Tangra. It designs and builds homes and offices in Siliguri from Kolkata: it has no office or showroom in Siliguri, so site visits are planned in advance, modular units are trucked in from the workshop and an installation team travels with them. ${WHAT_IS_FREE}, and ${DELIVERY_PHRASE}.`;
}

/** The first thing a town page says: what we do there and how it works. */
export function townAnswer(name: string): string {
  return `${SITE.name} is a Kolkata interior design studio with its workshop in Tangra. It designs and builds homes and offices in ${name}, travelling from Kolkata. ${WHAT_IS_FREE}, and ${DELIVERY_PHRASE}.`;
}

export function districtAnswer(name: string): string {
  return `${SITE.name} is a Kolkata interior design studio with its workshop in Tangra. It takes up homes and offices across ${name} district, travelling from Kolkata. ${WHAT_IS_FREE}, and ${DELIVERY_PHRASE}.`;
}

/** The Kolkata page's opening answer: who, where, since when, how it works. */
export function kolkataAnswer(): string {
  const founders = SITE.founders.map((f) => f.name).join(' and ');
  return `${SITE.name} is a turnkey interior design studio in ${SITE.address.locality}, ${SITE.address.city}, founded in ${SITE.foundingYear} by ${founders}. It designs and builds homes and offices across Kolkata from its own workshop. ${WHAT_IS_FREE}, with ${DELIVERY_PHRASE} and a ${SITE.warranty.termYears}-year warranty on modular components and workmanship.`;
}

/** The hub's opening answer. */
export function stateAnswer(stateName: string): string {
  return `${SITE.name} is a Kolkata interior design studio with its head office and workshop in Tangra. It designs and builds homes and offices in Kolkata first, then across ${stateName}. ${WHAT_IS_FREE}, and ${DELIVERY_PHRASE}.`;
}
