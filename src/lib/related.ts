import { ARTICLES } from '@/lib/blog';
import type { Article } from '@/lib/blog';
import { SERVICES } from '@/lib/services';
import type { ServiceData } from '@/lib/services';
import { CITIES, CITY_BY_SLUG } from '@/lib/locations';
import type { CityData } from '@/lib/locations';
import { NEIGHBOURHOODS } from '@/lib/locations/neighbourhoods';
import type { NeighbourhoodData } from '@/lib/locations/neighbourhoods';
import { neighbourhoodsByZone } from '@/lib/locations/neighbourhoods/content';
import { SERVICE_GUIDES } from '@/lib/blog/service-guides';
import { placesForArticle, articleBodyText } from '@/lib/blog/places';

/**
 * Cross-links between the three content layers — services, cities and the
 * blog — which until now were islands: no article linked to a service or
 * city page, and no service or city page linked to an article. The matching
 * is deliberately simple and deterministic (category, tags, names), so a
 * given page always shows the same related content.
 */

const norm = (s: string) => s.toLowerCase();

/**
 * Whole-word match. Town names are short ("Suri", "Adra", "Bally"), and a
 * plain substring test finds them inside "measuring", "quadrant" and
 * "Ballygunge".
 */
function hasTerm(text: string, term: string): boolean {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`).test(text);
}

/** Blog category that speaks to each service category. */
const CATEGORY_FOR_SERVICE: Record<ServiceData['category'], string[]> = {
  package: ['cost-guides', 'planning-process'],
  bhk: ['cost-guides', 'planning-process'],
  room: ['design-ideas', 'cost-guides'],
  commercial: ['commercial'],
  specialty: ['materials-finishes', 'design-ideas'],
};

function serviceTerms(service: ServiceData): string[] {
  return [
    service.slug.replace(/-/g, ' '),
    service.shortName,
    ...service.keywords,
  ].map(norm);
}

function articleTerms(a: Article): string[] {
  return [a.title, a.slug.replace(/-/g, ' '), ...a.tags].map(norm);
}

/**
 * Which city an article is about. A guide is about a city when its title,
 * slug, tags or description name it, or when its body names it three times or
 * more (and more often than the other city). An article that names both
 * cities is a comparison and suits either city's pages; one that names only
 * Kolkata stays off Siliguri pages, and one that names only Siliguri stays
 * off Kolkata pages.
 */
function mentionCount(a: Article, term: string): number {
  return (
    articleBodyText(a).match(
      new RegExp(`(?:^|[^a-z0-9])${term}(?=$|[^a-z0-9])`, 'g'),
    )?.length ?? 0
  );
}

function aboutCity(a: Article, term: string, other: string): boolean {
  const head = norm(`${articleTerms(a).join(' ')} ${a.description}`);
  if (hasTerm(head, term)) return true;
  const n = mentionCount(a, term);
  return n >= 3 && n > mentionCount(a, other);
}

const aboutKolkata = (a: Article) => aboutCity(a, 'kolkata', 'siliguri');
const aboutSiliguri = (a: Article) => aboutCity(a, 'siliguri', 'kolkata');

/** Names Kolkata and not Siliguri: never shown on a Siliguri page. */
export const isKolkataArticle = (a: Article) =>
  aboutKolkata(a) && !aboutSiliguri(a);
/** Names Siliguri: a Siliguri guide, or a comparison that includes it. */
export const isSiliguriArticle = (a: Article) => aboutSiliguri(a);

/** Guides about Siliguri, newest first. */
export function siliguriArticles(): Article[] {
  return ARTICLES.filter(isSiliguriArticle);
}

/** Whether an article suits a page of the given city. */
function fitsCity(a: Article, citySlug: string): boolean {
  if (citySlug === 'siliguri') return !isKolkataArticle(a);
  return !(aboutSiliguri(a) && !aboutKolkata(a));
}

function cityTerms(city: CityData): string[] {
  return [city.name, ...(city.aka ?? [])].map(norm);
}

/** Articles worth reading from a service page. */
export function articlesForService(
  service: ServiceData,
  limit = 3,
  citySlug?: string,
): Article[] {
  const terms = serviceTerms(service);
  const cats = CATEGORY_FOR_SERVICE[service.category] ?? [];
  return ARTICLES.filter((a) => !citySlug || fitsCity(a, citySlug))
    .map((a) => {
      const text = articleTerms(a).join(' ');
      let score = 0;
      if (
        service.slug === 'modular-kitchen' &&
        a.category === 'modular-kitchen'
      )
        score += 5;
      if (cats.includes(a.category)) score += 2;
      for (const t of terms) if (t.length > 3 && text.includes(t)) score += 3;
      const chosen = (SERVICE_GUIDES[service.slug] ?? []).indexOf(a.slug);
      if (chosen >= 0) score += 20 - chosen;
      // On a Siliguri page, a guide about Siliguri that touches the service leads.
      if (citySlug === 'siliguri' && isSiliguriArticle(a) && score > 0)
        score += 15;
      return { a, score };
    })
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score || x.a.title.localeCompare(y.a.title))
    .slice(0, limit)
    .map((x) => x.a);
}

/** Articles that mention a city (city guides, local case studies). */
export function articlesForCity(city: CityData, limit = 3): Article[] {
  const terms = cityTerms(city);
  return ARTICLES.filter((a) => {
    const text = articleTerms(a).join(' ');
    return terms.some((t) => hasTerm(text, t));
  })
    .sort((a, b) => a.title.localeCompare(b.title))
    .slice(0, limit);
}

/** Zone-balanced default for a Kolkata guide: the first neighbourhoods of each zone. */
function leadNeighbourhoods(limit: number): NeighbourhoodData[] {
  const groups = neighbourhoodsByZone('kolkata').map((g) => g.items);
  const out: NeighbourhoodData[] = [];
  for (let i = 0; out.length < limit && groups.some((g) => g[i]); i++)
    for (const g of groups) if (g[i] && out.length < limit) out.push(g[i]);
  return out;
}

/**
 * Kolkata neighbourhood pages an article should point to: those it names in
 * its title, slug or tags first; then, for a Kolkata city guide, a
 * zone-balanced selection. Other articles get none, so the links are never
 * padding on an unrelated page.
 */
export function neighbourhoodsForArticle(
  a: Article,
  limit = 6,
): NeighbourhoodData[] {
  const text = articleTerms(a).join(' ');
  const named = NEIGHBOURHOODS.filter((n) => {
    const name = norm(n.name.replace(/\s*\(.*\)\s*$/, ''));
    return (
      (n.city !== 'siliguri' || isSiliguriArticle(a)) && hasTerm(text, name)
    );
  });
  const isKolkataGuide =
    a.category === 'city-guides' &&
    cityTerms(CITY_BY_SLUG['kolkata']).some((t) => hasTerm(text, t));
  const picked = [...named];
  if (isKolkataGuide)
    for (const n of leadNeighbourhoods(limit))
      if (!picked.some((p) => p.slug === n.slug)) picked.push(n);
  return picked.slice(0, limit);
}

/** Services an article should point readers at. */
export function servicesForArticle(a: Article, limit = 4): ServiceData[] {
  const text = articleTerms(a).join(' ');
  return SERVICES.map((s) => {
    let score = 0;
    if (s.slug === 'modular-kitchen' && a.category === 'modular-kitchen')
      score += 5;
    if ((CATEGORY_FOR_SERVICE[s.category] ?? []).includes(a.category))
      score += 1;
    for (const t of serviceTerms(s))
      if (t.length > 3 && text.includes(t)) score += 3;
    return { s, score };
  })
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score || x.s.name.localeCompare(y.s.name))
    .slice(0, limit)
    .map((x) => x.s);
}

/** Cities an article names — its natural local landing pages. */
export function citiesForArticle(a: Article, limit = 4): CityData[] {
  const text = articleTerms(a).join(' ');
  return CITIES.filter((c) => cityTerms(c).some((t) => hasTerm(text, t)))
    .sort((x, y) => x.tier - y.tier || x.name.localeCompare(y.name))
    .slice(0, limit);
}

/* ────────────────────────────────────────────────────────────────────────── */
/* Location pages: guides and services chosen by what the page itself says     */
/* ────────────────────────────────────────────────────────────────────────── */

type GuideRule = { slug: string; pattern: RegExp; weight: number };

/** Guides that exist in the blog, with the page content that makes each relevant. */
const GUIDE_RULES: GuideRule[] = [
  {
    slug: 'old-south-kolkata-flat-renovation-cost',
    pattern:
      /\b(older|old|ageing|1950s|1960s|1970s|1980s|cooperative|rewiring|seepage|redevelop\w*)\b/g,
    weight: 2,
  },
  {
    slug: 'heritage-old-kolkata-house-interiors-keep-and-modernise',
    pattern:
      /\b(heritage|mansion|ancestral|century|lime plaster|red oxide|high ceilings?|courtyard|colonial)\b/g,
    weight: 3,
  },
  {
    slug: 'new-town-rajarhat-interior-cost',
    pattern:
      /\b(new town|rajarhat|action area|gated|township|bare shell|builder|handover|high-rise)\b/g,
    weight: 3,
  },
  {
    slug: 'new-flat-handover-to-move-in-checklist',
    pattern:
      /\b(handover|handed over|bare shell|possession|snagging|new flat)\b/g,
    weight: 3,
  },
  {
    slug: 'damp-seepage-fixes-before-interiors-kolkata-flat',
    pattern:
      /\b(damp|seepage|monsoon|waterlogg\w*|flood\w*|canal|wetland|moisture|leak\w*|humid\w*)\b/g,
    weight: 2,
  },
  {
    slug: 'housing-society-permission-for-interior-work',
    pattern:
      /\b(society|association|permission|noc|working hours|lift|gated|rule sheet)\b/g,
    weight: 1,
  },
  {
    slug: 'office-interior-cost-kolkata-per-sq-ft',
    pattern: /\b(offices?|clinics?|commercial|professional|sector v)\b/g,
    weight: 1,
  },
  {
    slug: 'thakur-ghar-pooja-room-design-bengali-homes',
    pattern: /\b(pooja|puja|thakur|mandir|shrine)\b/g,
    weight: 2,
  },
  {
    slug: 'modular-kitchen-cost-in-kolkata',
    pattern: /\bkitchens?\b/g,
    weight: 1,
  },
  {
    slug: 'interior-design-for-humid-coastal-cities',
    pattern: /\b(coastal|salinity|salt air|sea|humid\w*|rain\w*)\b/g,
    weight: 2,
  },
];

/** Always-available fallbacks, in the order they are used. */
const GUIDE_FALLBACKS = [
  'interior-design-cost-in-kolkata',
  'how-to-read-an-interior-design-quote',
  'interior-designers-in-kolkata-guide',
];

/**
 * Guides a place page should link to, chosen from what the page says about
 * its own homes, conditions and briefs. Only blog posts that exist are
 * returned, and a page that says nothing matching gets the cost and quote
 * guides rather than an unrelated one.
 */
export function guidesForPlaceText(
  text: string,
  options: { zoneHint?: string; limit?: number } = {},
): Article[] {
  const { zoneHint = '', limit = 3 } = options;
  const lower = norm(text);
  const scored = GUIDE_RULES.map((r) => {
    const hits = lower.match(r.pattern)?.length ?? 0;
    let score = Math.min(hits, 4) * r.weight;
    if (
      r.slug === 'heritage-old-kolkata-house-interiors-keep-and-modernise' &&
      zoneHint === 'North Kolkata'
    )
      score += 3;
    if (
      r.slug === 'new-town-rajarhat-interior-cost' &&
      zoneHint === 'Salt Lake and New Town'
    )
      score += 3;
    return { slug: r.slug, score };
  })
    .filter((x) => x.score >= 2)
    .sort((a, b) => b.score - a.score);
  const order = [...scored.map((x) => x.slug), ...GUIDE_FALLBACKS];
  const out: Article[] = [];
  for (const slug of order) {
    const a = ARTICLES.find((x) => x.slug === slug);
    if (a && !out.includes(a)) out.push(a);
    if (out.length >= limit) break;
  }
  return out;
}

/** Words too common to say anything about a page's topic. */
const TOPIC_STOP = new Set(
  'about after again also around because before being between built could every first from have home homes house houses interior interiors into their there these they this those through under what when where which while will with without your siliguri guide guides design designs'.split(
    ' ',
  ),
);

function topicWords(text: string): Set<string> {
  return new Set(
    norm(text)
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 5 && !TOPIC_STOP.has(w)),
  );
}

/** Generic guides that name no city, used to fill a short Siliguri list. */
const SILIGURI_FALLBACKS = [
  'how-to-read-an-interior-design-quote',
  'housing-society-permission-for-interior-work',
  'new-flat-handover-to-move-in-checklist',
];

/**
 * Guides for a Siliguri page, chosen by content: Siliguri guides whose title,
 * tags or slug share words with the page text come first, then the remaining
 * Siliguri guides, then city-neutral guides. A Kolkata guide never appears.
 */
export function guidesForSiliguriText(text: string, limit = 3): Article[] {
  const words = topicWords(text);
  const scored = siliguriArticles()
    .filter((a) => !isKolkataArticle(a))
    .map((a) => {
      const own = topicWords(articleTerms(a).join(' '));
      let score = 0;
      for (const w of own) if (words.has(w)) score++;
      return { a, score };
    })
    .sort((x, y) => y.score - x.score || x.a.title.localeCompare(y.a.title));
  const out = scored.map((x) => x.a);
  for (const slug of SILIGURI_FALLBACKS) {
    const a = ARTICLES.find((x) => x.slug === slug);
    if (a && !isKolkataArticle(a) && !out.includes(a)) out.push(a);
  }
  return out.slice(0, limit);
}

/** Guides for a neighbourhood page of either city. */
export function guidesForNeighbourhood(
  n: NeighbourhoodData,
  limit = 3,
): Article[] {
  const text = [
    n.summary,
    n.housingStock,
    n.access,
    n.style,
    ...n.briefs,
    ...n.homes.map((h) => `${h.type} ${h.note}`),
  ].join(' ');
  if (n.city === 'siliguri') return guidesForSiliguriText(text, limit);
  return guidesForPlaceText(text, { zoneHint: n.zone, limit });
}

/** Guides for a town page: its own matches first, then those its conditions call for. */
export function guidesForTown(city: CityData, limit = 3): Article[] {
  const p = city.profile;
  if (city.slug === 'siliguri')
    return guidesForSiliguriText(
      p ? [p.housing, p.conditions, ...p.briefs].join(' ') : city.housingNote,
      limit,
    );
  const named = articlesForCity(city, limit);
  const text = p
    ? [p.housing, p.conditions, ...p.briefs].join(' ')
    : `${city.housingNote} ${city.styleNote}`;
  const out = [...named];
  for (const a of guidesForPlaceText(text, { limit: limit + named.length }))
    if (!out.some((x) => x.slug === a.slug)) out.push(a);
  return out.slice(0, limit);
}

/** What each service page answers, as words a brief might use. */
const SERVICE_BRIEF_TERMS: Record<string, RegExp> = {
  'modular-kitchen': /\bkitchens?\b|\bchimney\b|\bcountertop/g,
  'wardrobe-design': /\bwardrobes?\b|\bstorage\b|\bcupboards?\b/g,
  'bathroom-interiors': /\bbath(room)?s?\b|\btoilets?\b|\bwashrooms?\b/g,
  'false-ceiling-design': /\bfalse ceilings?\b|\bcove\b|\bceiling\b/g,
  'pooja-room-design': /\bpooja\b|\bpuja\b|\bthakur\b|\bmandir\b/g,
  'renovation-remodeling':
    /\brenovat\w*|\bremodel\w*|\bold(er)?\b|\brewir\w*|\bseepage\b|\bredevelop\w*|\brefresh\b|\brefurbish\w*/g,
  'commercial-office-interiors':
    /\boffices?\b|\bclinics?\b|\bconsult\w*|\bprofessional\b/g,
  'home-office-interiors':
    /\bhome office\b|\bstudy\b|\bwork(ing)? (from home|remotely)\b/g,
  'living-room-interiors': /\bliving\b|\bdrawing room\b|\bhall\b|\btv unit\b/g,
  'bedroom-interiors': /\bbedrooms?\b/g,
  'kids-room-interiors': /\bkids?\b|\bchild\w*|\bnursery\b/g,
  'dining-room-interiors': /\bdining\b|\bcrockery\b/g,
  '1bhk-interior-design': /\b1 ?bhk\b|\bcompact\b|\bstudio flat\b/g,
  '2bhk-interior-design': /\b2 ?bhk\b/g,
  '3bhk-interior-design': /\b3 ?bhk\b/g,
  '4bhk-interior-design': /\b4 ?bhk\b|\bduplex\b|\bpenthouse\b/g,
  'villa-interior-design': /\bvillas?\b|\bbungalows?\b|\bindependent house\b/g,
  'full-home-interiors':
    /\bbare shell\b|\bturnkey\b|\bfull[- ]home\b|\bcomplete\b|\bhandover\b|\bnew flat\b/g,
  'retail-store-interiors': /\bshops?\b|\bshowrooms?\b|\bboutiques?\b/g,
  'restaurant-cafe-interiors': /\bcafes?\b|\brestaurants?\b/g,
};

/** Defaults used only to fill a short list. */
const SERVICE_FILL = [
  'full-home-interiors',
  'modular-kitchen',
  'wardrobe-design',
  'renovation-remodeling',
  'bedroom-interiors',
  'living-room-interiors',
];

/**
 * Services chosen by a page's own briefs (and, more lightly, its home types),
 * not the same eight for everyone. Returns at least `min` services so a page
 * with few briefs still has somewhere to send the reader.
 */
export function servicesForBriefs(
  briefs: string[],
  homes: string[] = [],
  limit = 6,
  min = 4,
): ServiceData[] {
  const scored = SERVICES.map((s) => {
    const re = SERVICE_BRIEF_TERMS[s.slug];
    if (!re) return { s, score: 0 };
    const inBriefs = norm(briefs.join(' ')).match(re)?.length ?? 0;
    const inHomes = norm(homes.join(' ')).match(re)?.length ?? 0;
    return { s, score: inBriefs * 3 + inHomes };
  })
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score || x.s.name.localeCompare(y.s.name))
    .map((x) => x.s);
  const out = scored.slice(0, limit);
  for (const slug of SERVICE_FILL) {
    if (out.length >= Math.max(min, Math.min(limit, 4))) break;
    const s = SERVICES.find((x) => x.slug === slug);
    if (s && !out.includes(s)) out.push(s);
  }
  return out.slice(0, limit);
}

export function servicesForNeighbourhood(
  n: NeighbourhoodData,
  limit = 6,
): ServiceData[] {
  return servicesForBriefs(
    n.briefs,
    n.homes.map((h) => `${h.type} ${h.note}`),
    limit,
  );
}

/**
 * Guides for a Kolkata neighbourhood page: articles that name the area in
 * their text, or whose topic is about housing of that kind (see
 * `placesForArticle`). Most-specific first: articles that name the area come
 * before those linked by topic.
 */
export function articlesForNeighbourhood(
  n: NeighbourhoodData,
  limit = 3,
): Article[] {
  return ARTICLES.map((a) => {
    const places = placesForArticle(a, 12);
    const i = places.neighbourhoods.findIndex((x) => x.slug === n.slug);
    const name = norm(n.name.replace(/\s*\(.*\)\s*$/, ''));
    const inTitle = hasTerm(
      norm(`${a.title} ${a.slug.replace(/-/g, ' ')}`),
      name,
    );
    return {
      a,
      rank: i < 0 ? -1 : i,
      mentioned: places.allMentioned,
      inTitle,
    };
  })
    .filter((x) => x.rank >= 0)
    .sort(
      (x, y) =>
        Number(y.inTitle) - Number(x.inTitle) ||
        Number(y.mentioned) - Number(x.mentioned) ||
        x.rank - y.rank ||
        x.a.title.localeCompare(y.a.title),
    )
    .slice(0, limit)
    .map((x) => x.a);
}
