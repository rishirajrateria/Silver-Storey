import { describe, expect, it, vi } from 'vitest';
import { absoluteUrl } from '@/lib/seo/site';
import { buildLlmsTxt, buildLlmsFullTxt } from '@/lib/seo/llms';
import {
  NEIGHBOURHOODS,
  neighbourhoodPath,
  neighbourhoodsInCity,
} from '@/lib/locations/neighbourhoods';
import { NEIGHBOURHOOD_PLAN } from '@/lib/locations/neighbourhoods/plan';
import {
  siliguriHubNeighbourhoods,
  SILIGURI_HUB_NEIGHBOURHOOD_SLUGS,
  neighbourhoodPricingNote,
  neighbourhoodPricingTitle,
} from '@/lib/locations/neighbourhoods/content';
import { neighbourhoodAnswer, siliguriAnswer } from '@/lib/locations/meta';
import { SERVICES, SERVICE_CITY_SLUGS, serviceCityPath } from '@/lib/services';
import { CITY_BY_SLUG } from '@/lib/locations';
import {
  guidesForNeighbourhood,
  guidesForSiliguriText,
  isKolkataArticle,
  isSiliguriArticle,
  articlesForService,
} from '@/lib/related';
import type { Article } from '@/lib/blog';
import { ARTICLES } from '@/lib/blog';
import { neighbourhoodArea, placeNode } from '@/lib/seo/schema';
import { cityAreaServed } from '@/lib/locations/schema';
import { STATE_BY_SLUG } from '@/lib/locations';
import { MENU_NEIGHBOURHOODS } from '@/features/Hero/components/MenuOverlay';

vi.mock('@/lib/db/content', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/db/content')>();
  return {
    ...actual,
    getTestimonials: async () => [],
    getProjectPageSummaries: async () => [],
    getAllProjectSlugs: async () => [],
    getLookbooks: async () => [],
    getCategoriesWithImages: async () => [],
    getProjectPageLinks: async () => [],
    getBlogPosts: async () => [],
  };
});

const article = (over: Partial<Article>): Article => ({
  slug: 'x',
  title: 'x',
  description: 'x',
  category: 'cost-guides',
  tags: [],
  publishedAt: '2026-01-01',
  author: 'x',
  sections: [{ heading: 'h', paragraphs: ['body'] }],
  ...over,
});

describe('sitemap coverage', () => {
  it('lists every neighbourhood of every city in sitemap 1', async () => {
    const { default: sitemap } = await import('@/app/sitemap');
    const urls = (await sitemap({ id: Promise.resolve('1') })).map(
      (e) => e.url,
    );
    for (const n of NEIGHBOURHOODS)
      expect(urls, n.slug).toContain(absoluteUrl(neighbourhoodPath(n)));
    expect(urls).toContain(
      absoluteUrl('/interior-designers/west-bengal/siliguri'),
    );
  });

  it('lists every service page of every service city in sitemap 2, once', async () => {
    const { default: sitemap } = await import('@/app/sitemap');
    const urls = (await sitemap({ id: Promise.resolve('2') })).map(
      (e) => e.url,
    );
    expect(urls.length).toBe(SERVICES.length * SERVICE_CITY_SLUGS.length);
    expect(new Set(urls).size).toBe(urls.length);
    for (const city of SERVICE_CITY_SLUGS)
      for (const s of SERVICES)
        expect(urls).toContain(absoluteUrl(serviceCityPath(s, city)));
  });
});

describe('llms coverage', () => {
  const short = buildLlmsTxt();
  const full = buildLlmsFullTxt();

  it('llms.txt links every Siliguri neighbourhood and service page, and says it is served from Kolkata', () => {
    expect(short).toContain('## Siliguri neighbourhoods');
    expect(short).toContain('## Siliguri service pages');
    for (const n of neighbourhoodsInCity('siliguri'))
      expect(short, n.slug).toContain(absoluteUrl(neighbourhoodPath(n)));
    for (const s of SERVICES)
      expect(short, s.slug).toContain(
        absoluteUrl(serviceCityPath(s, 'siliguri')),
      );
    expect(short).toMatch(/no office or showroom/i);
  });

  it('llms-full.txt has the Siliguri services and neighbourhoods sections and the city profile', () => {
    expect(full).toContain('# Siliguri services in detail');
    expect(full).toContain('# Siliguri neighbourhoods');
    expect(full).toContain('## Siliguri');
    for (const n of neighbourhoodsInCity('siliguri'))
      expect(full, n.slug).toContain(`## ${n.name}, Siliguri (${n.zone})`);
    expect(full).toContain(
      CITY_BY_SLUG['siliguri'].profile!.logistics.slice(0, 40),
    );
  });

  it('counts come from the data, not from a fixed number', () => {
    expect(short).toContain(
      `${neighbourhoodsInCity('kolkata').length} Kolkata neighbourhoods and ${neighbourhoodsInCity('siliguri').length} Siliguri neighbourhoods`,
    );
  });
});

describe('site search', () => {
  it('finds a Siliguri service page and a Siliguri neighbourhood by name', async () => {
    const { searchSite } = await import('@/lib/search');
    const svc = await searchSite('modular kitchen siliguri');
    expect(svc.map((h) => h.path)).toContain(
      '/services/modular-kitchen/siliguri',
    );
    const sil = NEIGHBOURHOODS.find((n) => n.city === 'siliguri');
    if (sil) {
      const hits = await searchSite(sil.name);
      const hit = hits.find((h) => h.path === neighbourhoodPath(sil));
      expect(hit?.title).toContain('Siliguri');
      expect(hit?.title).not.toContain('Kolkata');
    }
  });
});

describe('related selectors keep the cities apart', () => {
  it('tells Kolkata guides from Siliguri guides by where they name the city', () => {
    const kolkata = article({ title: 'Modular kitchen cost in Kolkata' });
    const siliguri = article({ title: 'Renovating an old Siliguri house' });
    const bodyKolkata = article({
      title: 'Plywood grades',
      sections: [
        {
          paragraphs: [
            'In Kolkata damp is common. Kolkata kitchens need BWP. Kolkata flats too.',
          ],
        },
      ],
    });
    const neutral = article({ title: 'How to read a quote' });
    expect(isKolkataArticle(kolkata)).toBe(true);
    expect(isKolkataArticle(bodyKolkata)).toBe(true);
    expect(isKolkataArticle(neutral)).toBe(false);
    expect(isSiliguriArticle(siliguri)).toBe(true);
    expect(isSiliguriArticle(kolkata)).toBe(false);
  });

  it('never gives a Kolkata guide to a Siliguri page, and vice versa', () => {
    for (const n of neighbourhoodsInCity('siliguri'))
      for (const a of guidesForNeighbourhood(n, 6))
        expect(isKolkataArticle(a), `${n.slug}: ${a.slug}`).toBe(false);
    for (const a of guidesForSiliguriText('rain damp kitchen', 10))
      expect(isKolkataArticle(a), a.slug).toBe(false);
    for (const s of SERVICES) {
      for (const a of articlesForService(s, 6, 'siliguri'))
        expect(isKolkataArticle(a), `${s.slug}: ${a.slug}`).toBe(false);
    }
    expect(ARTICLES.length).toBeGreaterThan(0);
  });
});

describe('Siliguri page copy and schema', () => {
  it('answers first, says it is served from Kolkata and claims no local office', () => {
    for (const text of [
      siliguriAnswer(),
      neighbourhoodAnswer('Matigara', 'Siliguri'),
    ]) {
      expect(text).toContain('Kolkata');
      expect(text).toMatch(/no (local )?office|from Kolkata/);
      expect(text).toContain('45 days');
      expect(text).not.toMatch(/\bour (Siliguri|local) (office|showroom)/i);
    }
    expect(neighbourhoodAnswer('Ballygunge')).not.toContain('Siliguri');
  });

  it('prices every Siliguri neighbourhood from the Kolkata baseline and says so', () => {
    for (const n of neighbourhoodsInCity('siliguri')) {
      expect(neighbourhoodPricingNote(n)).toContain('Kolkata baseline');
      expect(neighbourhoodPricingNote(n)).toContain('transport');
      expect(neighbourhoodPricingTitle(n)).toContain(n.name);
    }
  });

  it('names Siliguri areaServed inside Darjeeling district and West Bengal', () => {
    const city = CITY_BY_SLUG['siliguri'];
    const state = STATE_BY_SLUG['west-bengal'];
    const node = cityAreaServed(city, state) as Record<string, any>;
    expect(node.name).toBe('Siliguri');
    expect(node.containedInPlace.name).toBe('Darjeeling district');
    expect(node.containedInPlace.containedInPlace.name).toBe('West Bengal');
    const hood = placeNode(
      neighbourhoodArea({ name: 'Matigara' }, city, state),
    ) as Record<string, any>;
    expect(hood.containedInPlace.name).toBe('Siliguri');
  });
});

describe('links into Siliguri', () => {
  it('the hub, footer and menu names exist in the plan', () => {
    const planned = new Set(
      NEIGHBOURHOOD_PLAN.filter((p) => p.city === 'siliguri').map(
        (p) => p.slug,
      ),
    );
    for (const s of SILIGURI_HUB_NEIGHBOURHOOD_SLUGS)
      expect(planned.has(s), s).toBe(true);
    for (const n of MENU_NEIGHBOURHOODS.filter((m) =>
      m.href.includes('/siliguri/'),
    ))
      expect(planned.has(n.href.split('/').pop()!), n.href).toBe(true);
    expect(siliguriHubNeighbourhoods().length).toBe(
      neighbourhoodsInCity('siliguri').length > 0
        ? SILIGURI_HUB_NEIGHBOURHOOD_SLUGS.length
        : 0,
    );
  });
});
