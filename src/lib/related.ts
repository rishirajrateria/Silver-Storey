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
import { placesForArticle } from '@/lib/blog/places';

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

function cityTerms(city: CityData): string[] {
  return [city.name, ...(city.aka ?? [])].map(norm);
}

/** Articles worth reading from a service page. */
export function articlesForService(service: ServiceData, limit = 3): Article[] {
  const terms = serviceTerms(service);
  const cats = CATEGORY_FOR_SERVICE[service.category] ?? [];
  return ARTICLES.map((a) => {
    const text = articleTerms(a).join(' ');
    let score = 0;
    if (service.slug === 'modular-kitchen' && a.category === 'modular-kitchen')
      score += 5;
    if (cats.includes(a.category)) score += 2;
    for (const t of terms) if (t.length > 3 && text.includes(t)) score += 3;
    const chosen = (SERVICE_GUIDES[service.slug] ?? []).indexOf(a.slug);
    if (chosen >= 0) score += 20 - chosen;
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
    return hasTerm(text, name);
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
