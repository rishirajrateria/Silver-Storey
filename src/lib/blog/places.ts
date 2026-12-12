import type { Article } from './types';
import { CITIES } from '@/lib/locations';
import type { CityData } from '@/lib/locations';
import { NEIGHBOURHOODS } from '@/lib/locations/neighbourhoods';
import type { NeighbourhoodData } from '@/lib/locations/neighbourhoods';

/**
 * Places an article actually talks about, for the link block under it. The
 * match runs on the whole article text and keeps the order of first mention,
 * so the block never shows places the reader has not just read about.
 */

/** Every word of an article that a reader sees, lower-cased. */
export function articleBodyText(a: Article): string {
  return [
    a.title,
    ...(a.keyTakeaways ?? []),
    ...a.sections.flatMap((s) => [
      s.heading ?? '',
      ...(s.paragraphs ?? []),
      ...(s.bullets ?? []),
      ...(s.numbered ?? []),
      s.callout ?? '',
      ...(s.table ? s.table.rows.flat() : []),
    ]),
    ...(a.faqs ?? []).flatMap((f) => [f.question, f.answer]),
  ]
    .join(' \n ')
    .toLowerCase();
}

function wordRegex(term: string): RegExp {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?:^|[^a-z0-9])${escaped}(?=$|[^a-z0-9])`, 'g');
}

/** Positions of whole-word matches of `term` in `text`. */
function positions(text: string, term: string): number[] {
  const out: number[] = [];
  for (const m of text.matchAll(wordRegex(term))) {
    // The match includes one leading separator character.
    out.push((m.index ?? 0) + (m[0].length - term.length));
  }
  return out;
}

/** Other ways the articles name a neighbourhood. */
const ALIASES: Record<string, string[]> = {
  'salt-lake-sector-v': ['sector v'],
  'salt-lake': ['bidhannagar'],
  'em-bypass': ['eastern metropolitan bypass'],
};

/** The head office is named in contact paragraphs, not discussed. */
const NEVER_MENTION = new Set(['tangra']);

function neighbourhoodTerms(n: NeighbourhoodData): string[] {
  const base = n.name.replace(/\s*\(.*\)\s*$/, '').toLowerCase();
  return [base, ...(ALIASES[n.slug] ?? [])];
}

type Hit<T> = { item: T; first: number };

function mentioned<T>(
  text: string,
  items: T[],
  terms: (x: T) => string[],
): Hit<T>[] {
  const hits: Hit<T>[] = [];
  for (const item of items) {
    const all = terms(item).flatMap((t) => positions(text, t));
    if (all.length) hits.push({ item, first: Math.min(...all) });
  }
  return hits;
}

/**
 * Neighbourhoods to point at when an article names too few of them: places
 * whose housing the topic is really about. Chosen by hand, never padded.
 */
const TOPIC_NEIGHBOURHOODS: Record<string, string[]> = {
  'heritage-old-kolkata-house-interiors-keep-and-modernise': [
    'alipore',
    'ballygunge',
    'bhowanipore',
    'shyambazar',
  ],
  'old-south-kolkata-flat-renovation-cost': [
    'ballygunge',
    'gariahat',
    'jodhpur-park',
    'dhakuria',
    'jadavpur',
  ],
  'damp-seepage-fixes-before-interiors-kolkata-flat': [
    'ballygunge',
    'gariahat',
    'jadavpur',
    'tollygunge',
  ],
  'new-town-rajarhat-interior-cost': [
    'new-town',
    'rajarhat',
    'new-town-action-area-i',
    'baguiati',
  ],
  'office-interior-cost-kolkata-per-sq-ft': [
    'salt-lake-sector-v',
    'camac-street',
    'park-street',
    'new-town',
  ],
  'office-interior-design-guide': [
    'salt-lake-sector-v',
    'camac-street',
    'park-street',
  ],
  'housing-society-permission-for-interior-work': [
    'new-town',
    'salt-lake',
    'em-bypass',
    'rajarhat',
  ],
  'new-flat-handover-to-move-in-checklist': [
    'new-town',
    'rajarhat',
    'em-bypass',
    'joka',
  ],
  'first-time-home-buyer-interior-faq': ['new-town', 'rajarhat', 'em-bypass'],
};

export interface ArticlePlaces {
  cities: CityData[];
  neighbourhoods: NeighbourhoodData[];
  /** True when every neighbourhood shown is named in the article. */
  allMentioned: boolean;
}

/**
 * Cities and neighbourhoods an article names, in order of first mention,
 * with hand-picked topical neighbourhoods added only when fewer than three
 * are named.
 */
export function placesForArticle(a: Article, limit = 6): ArticlePlaces {
  const text = articleBodyText(a);

  const cities = mentioned(text, CITIES, (c) =>
    [c.name, ...(c.aka ?? [])].map((t) => t.toLowerCase()),
  )
    .sort((x, y) => x.item.tier - y.item.tier || x.first - y.first)
    .slice(0, 4)
    .map((h) => h.item);

  // Neighbourhood names repeat across cities ("Burrabazar"), so a Siliguri
  // area counts only in an article that names Siliguri.
  const namesSiliguri = wordRegex('siliguri').test(text);
  const named = mentioned(
    text,
    NEIGHBOURHOODS.filter(
      (n) =>
        !NEVER_MENTION.has(n.slug) && (n.city !== 'siliguri' || namesSiliguri),
    ),
    neighbourhoodTerms,
  );
  // "Salt Lake" is also inside "Salt Lake Sector V": count a short name only
  // where a longer neighbourhood name does not already cover it.
  const filtered = named.filter((h) => {
    const own = neighbourhoodTerms(h.item);
    const longer = named.filter(
      (o) =>
        o !== h &&
        neighbourhoodTerms(o.item).some((t) =>
          own.some((s) => t.length > s.length && t.includes(s)),
        ),
    );
    if (!longer.length) return true;
    const outside = own
      .flatMap((s) => positions(text, s))
      .filter(
        (p) =>
          !longer.some((o) =>
            neighbourhoodTerms(o.item).some((t) =>
              positions(text, t).some((q) => p >= q && p < q + t.length),
            ),
          ),
      );
    return outside.length > 0;
  });
  const picked = filtered.sort((x, y) => x.first - y.first).map((h) => h.item);

  let allMentioned = true;
  if (picked.length < 3) {
    for (const slug of TOPIC_NEIGHBOURHOODS[a.slug] ?? []) {
      const n = NEIGHBOURHOODS.find((x) => x.slug === slug);
      if (n && !picked.some((p) => p.slug === n.slug)) {
        picked.push(n);
        allMentioned = false;
      }
    }
  }
  return {
    cities,
    neighbourhoods: picked.slice(0, limit),
    allMentioned,
  };
}

/** Slugs of neighbourhoods an article should be linked from, for reverse links. */
export function articleNeighbourhoodSlugs(a: Article): string[] {
  return placesForArticle(a, 12).neighbourhoods.map((n) => n.slug);
}
