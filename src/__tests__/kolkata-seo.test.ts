import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  KOLKATA_EXTRA_FAQS,
  KOLKATA_META_TITLE,
} from '@/lib/locations/kolkata';
import {
  PRIORITY_CITY_SLUGS,
  budgetRows,
  priorityCopy,
} from '@/lib/locations/priority-cities';
import { cityFaqs } from '@/lib/locations/content';
import { CITY_BY_SLUG, getState } from '@/lib/locations';
import { articlesForCity } from '@/lib/related';
import { ARTICLES, ARTICLE_BY_SLUG } from '@/lib/blog';
import { SERVICES_WITH_CITY_PAGES } from '@/lib/services';
import { searchPhrase } from '@/lib/services/search-phrase';
import { INDEXNOW_KEY } from '@/lib/seo/indexnow';

const kolkata = CITY_BY_SLUG['kolkata'];

describe('Kolkata page', () => {
  it('title leads with the city phrase and fits', () => {
    expect(KOLKATA_META_TITLE).toMatch(/^Interior Designers in Kolkata/);
    expect(KOLKATA_META_TITLE.length).toBeLessThanOrEqual(60);
  });

  it('budget table starts and ends on the published band', () => {
    const two = budgetRows(kolkata).find((r) => r.label.startsWith('2BHK'))!;
    expect(two.cells[0]).toMatch(/^₹5\.5 L/);
    expect(two.cells[2]).toMatch(/₹12 L$/);
  });

  it('extra FAQs do not repeat the shared ones', () => {
    const qs = [
      ...KOLKATA_EXTRA_FAQS,
      ...cityFaqs(kolkata, getState('west-bengal')!),
    ].map((f) => f.question);
    expect(new Set(qs).size).toBe(qs.length);
  });

  it('has more than a dozen local guides to link to', () => {
    expect(articlesForCity(kolkata, 40).length).toBeGreaterThan(12);
  });
});

it('related slugs all exist', () => {
  for (const a of ARTICLES)
    for (const r of a.related ?? [])
      expect(ARTICLE_BY_SLUG[r], `${a.slug} → ${r}`).toBeDefined();
});

it('service × Kolkata titles fit and describe a service', () => {
  for (const s of SERVICES_WITH_CITY_PAGES) {
    const t = `${searchPhrase(s)} in Kolkata | Silver Storey`;
    expect(t.length, s.slug).toBeLessThanOrEqual(65);
    expect(t).toMatch(/design|interior|renovation/i);
  }
});

it('serves the IndexNow key file', () => {
  expect(readFileSync(`public/${INDEXNOW_KEY}.txt`, 'utf8')).toBe(INDEXNOW_KEY);
});

describe('priority cities', () => {
  it.each([...PRIORITY_CITY_SLUGS])('%s has full local copy', (slug) => {
    const city = CITY_BY_SLUG[slug];
    const copy = priorityCopy(slug)!;
    expect(
      copy.metaTitle.startsWith(`Interior Designers in ${city.name}`),
    ).toBe(true);
    expect(copy.metaTitle.length).toBeLessThanOrEqual(65);
    expect(copy.intro).toHaveLength(4);
    const qs = [
      ...copy.extraFaqs,
      ...cityFaqs(city, getState('west-bengal')!),
    ].map((f) => f.question);
    expect(new Set(qs).size).toBe(qs.length);
    expect(articlesForCity(city, 40).length).toBeGreaterThanOrEqual(5);
  });

  it('never claims a Siliguri office', () => {
    const text = JSON.stringify(priorityCopy('siliguri'));
    expect(text).toMatch(/do not have a Siliguri showroom/);
  });

  it('Siliguri budgets are scaled from the Kolkata book', () => {
    const two = budgetRows(CITY_BY_SLUG.siliguri).find((r) =>
      r.label.startsWith('2BHK'),
    )!;
    expect(two.cells[0]).toMatch(/^₹5\.2 L/);
  });
});
