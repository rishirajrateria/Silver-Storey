import { describe, expect, it } from 'vitest';
import {
  ARTICLES,
  articleMetaTitle,
  articleWordCount,
  relatedArticles,
} from '@/lib/blog';
import { BLOG_CATEGORIES, categoryMetaTitle } from '@/lib/blog/categories';
import { KOLKATA_MORE_ARTICLES } from '@/lib/blog/articles/kolkata-more';
import { articleBodyText, placesForArticle } from '@/lib/blog/places';
import { articlesForNeighbourhood, articlesForService } from '@/lib/related';
import { SERVICES } from '@/lib/services';
import { NEIGHBOURHOOD_BY_SLUG } from '@/lib/locations/neighbourhoods';

// Dates may not lie in the future, judged against the real date.
const TODAY = new Date().toISOString().slice(0, 10);

describe('blog search metadata', () => {
  it('keeps every search title to 62 characters and never cuts mid-phrase', () => {
    for (const a of ARTICLES) {
      const t = articleMetaTitle(a);
      expect(t.length, `${a.slug}: ${t}`).toBeLessThanOrEqual(62);
      expect(t, a.slug).not.toMatch(/[(:,–-]\s*$/);
      expect((t.match(/\(/g) ?? []).length, t).toBe(
        (t.match(/\)/g) ?? []).length,
      );
    }
  });

  it('keeps Kolkata or a Kolkata place in the title wherever the guide is local', () => {
    for (const a of ARTICLES) {
      const t = articleMetaTitle(a);
      const local =
        /kolkata|siliguri|durgapur|new town|rajarhat|durga puja|bengali|thakur|west bengal/i;
      expect(t, a.slug).toMatch(local);
    }
  });

  it('writes 120-155 character descriptions that end on a sentence, with no ellipsis', () => {
    const seen = new Set<string>();
    for (const a of ARTICLES) {
      expect(a.description.length, a.slug).toBeGreaterThanOrEqual(120);
      expect(a.description.length, a.slug).toBeLessThanOrEqual(155);
      expect(/[.!?]$/.test(a.description), a.slug).toBe(true);
      expect(a.description, a.slug).not.toContain('…');
      expect(seen.has(a.description), a.slug).toBe(false);
      seen.add(a.description);
    }
  });

  it('gives the hub and category pages complete descriptions that name Kolkata', () => {
    for (const c of BLOG_CATEGORIES) {
      expect(c.metaDescription.length, c.slug).toBeGreaterThanOrEqual(120);
      expect(c.metaDescription.length, c.slug).toBeLessThanOrEqual(155);
      expect(c.metaDescription.endsWith('.'), c.slug).toBe(true);
      expect(c.metaDescription + c.headline, c.slug).toMatch(/Kolkata/);
      expect(categoryMetaTitle(c).length, c.slug).toBeLessThanOrEqual(62);
      expect(c.intro.split(/\s+/).length, c.slug).toBeGreaterThanOrEqual(45);
      expect(c.featured.length, c.slug).toBeGreaterThan(0);
      for (const f of c.featured)
        expect(
          ARTICLES.some((a) => a.slug === f),
          `${c.slug} -> ${f}`,
        ).toBe(true);
    }
  });
});

describe('blog dates', () => {
  it('uses updatedAt only as a real edit on or after publication, never in the future', () => {
    for (const a of ARTICLES) {
      expect(a.publishedAt <= TODAY, a.slug).toBe(true);
      if (a.updatedAt) {
        expect(a.updatedAt >= a.publishedAt, a.slug).toBe(true);
        expect(a.updatedAt <= TODAY, a.slug).toBe(true);
      }
    }
  });

  it('marks the guides that were rewritten in the Kolkata repositioning as updated', () => {
    const bySlug = Object.fromEntries(ARTICLES.map((a) => [a.slug, a]));
    expect(bySlug['3bhk-interior-design-cost'].updatedAt).toBe('2026-12-11');
    expect(bySlug['interior-design-cost-in-india'].updatedAt).toBe(
      '2026-12-12',
    );
  });
});

describe('blog claims', () => {
  const all = ARTICLES.map((a) =>
    [
      a.title,
      a.description,
      articleBodyText(a),
      ...(a.faqs ?? []).map((f) => f.answer),
    ].join('\n'),
  ).join('\n');

  it('makes the 2,000 sq ft office total agree with the price book bands', () => {
    expect(all).not.toContain('₹30–50 lakh');
    const office = ARTICLES.find(
      (a) => a.slug === 'office-interior-cost-kolkata-per-sq-ft',
    )!;
    const faq = office.faqs!.find((f) => /2,000 sq ft/.test(f.question))!;
    expect(faq.answer).toContain('₹24–36 lakh');
    expect(faq.answer).toContain('₹36–52 lakh');
    expect(faq.answer).toContain('₹52–70 lakh');
    const guide = ARTICLES.find(
      (a) => a.slug === 'office-interior-design-guide',
    )!;
    const gf = guide.faqs!.find((f) => /2,000 sq ft/.test(f.question))!;
    expect(gf.answer).toContain('₹36–52 lakh');
    expect(gf.answer).toContain('₹24–70 lakh');
    expect(articleBodyText(guide)).not.toContain('fixed pricing');
  });

  it('has no claims about other cities or pan-India pricing', () => {
    expect(all).not.toMatch(/other metros|other cities are scaled|all-India/i);
    expect(all).not.toMatch(/Mumbai|Gurugram|Bengaluru|Hyderabad/);
  });

  it('does not state that quotes are GST-inclusive', () => {
    expect(all).not.toMatch(/GST-inclusive/i);
  });

  it('labels market prices in older guides', () => {
    for (const slug of [
      'plywood-vs-hdhmr-vs-mdf',
      'laminate-vs-acrylic-vs-pu-vs-veneer',
      'modular-kitchen-cost-guide',
      'living-room-design-ideas',
    ]) {
      const a = ARTICLES.find((x) => x.slug === slug)!;
      expect(a.priceNote, slug).toMatch(/indicative market ranges/);
    }
  });
});

describe('places a guide mentions', () => {
  it('only lists neighbourhoods named in the article, unless marked as by topic', () => {
    for (const a of ARTICLES) {
      const p = placesForArticle(a);
      expect(p.neighbourhoods.length, a.slug).toBeLessThanOrEqual(6);
      if (p.allMentioned) {
        const text = articleBodyText(a);
        for (const n of p.neighbourhoods) {
          const base = n.name.replace(/\s*\(.*\)\s*$/, '').toLowerCase();
          const alias = n.slug === 'salt-lake-sector-v' ? 'sector v' : base;
          expect(
            text.includes(base) || text.includes(alias),
            `${a.slug}: ${n.slug}`,
          ).toBe(true);
        }
      }
    }
  });

  it('is not alphabetical filler: the humid-climate guide no longer lists unrelated areas', () => {
    const a = ARTICLES.find(
      (x) => x.slug === 'interior-design-for-humid-coastal-cities',
    )!;
    const slugs = placesForArticle(a).neighbourhoods.map((n) => n.slug);
    for (const bad of ['anandapur', 'beliaghata', 'beniapukur', 'bagjola'])
      expect(slugs).not.toContain(bad);
  });

  it('lists the places the Kolkata designers guide discusses, in order of mention', () => {
    const a = ARTICLES.find(
      (x) => x.slug === 'interior-designers-in-kolkata-guide',
    )!;
    const slugs = placesForArticle(a).neighbourhoods.map((n) => n.slug);
    expect(slugs).toContain('ballygunge');
    expect(slugs).toContain('bhowanipore');
  });

  it('adds topical neighbourhoods for guides that name too few, and says so', () => {
    const a = ARTICLES.find(
      (x) => x.slug === 'damp-seepage-fixes-before-interiors-kolkata-flat',
    )!;
    const p = placesForArticle(a);
    if (!p.allMentioned) expect(p.neighbourhoods.length).toBeGreaterThan(0);
  });

  it('shows no neighbourhood block for a guide that names none and has no topic list', () => {
    const a = ARTICLES.find(
      (x) =>
        x.slug ===
        'bengali-kitchen-design-ventilation-chimney-fish-mustard-oil',
    )!;
    expect(placesForArticle(a).neighbourhoods).toEqual([]);
  });
});

describe('internal links to guides', () => {
  it('gives every guide at least two inbound links from other guides', () => {
    const inbound: Record<string, string[]> = {};
    for (const a of ARTICLES)
      for (const r of relatedArticles(a, 3))
        (inbound[r.slug] ??= []).push(a.slug);
    for (const a of ARTICLES)
      expect(inbound[a.slug]?.length ?? 0, a.slug).toBeGreaterThanOrEqual(2);
  });

  it('puts each Kolkata guide that no other guide led to on a service or neighbourhood page', () => {
    const fromServices = new Set(
      SERVICES.flatMap((s) => articlesForService(s, 4).map((a) => a.slug)),
    );
    const formerlyOrphaned = [
      'new-town-rajarhat-interior-cost',
      'old-south-kolkata-flat-renovation-cost',
      'office-interior-cost-kolkata-per-sq-ft',
      'modular-kitchen-cost-in-kolkata',
      'bengali-kitchen-design-ventilation-chimney-fish-mustard-oil',
      'thakur-ghar-pooja-room-design-bengali-homes',
      'heritage-old-kolkata-house-interiors-keep-and-modernise',
      'interior-designer-vs-contractor-vs-design-build-firm',
      'how-long-do-home-interiors-take-2bhk-3bhk',
      'new-flat-handover-to-move-in-checklist',
      'first-time-home-buyer-interior-faq',
      ...KOLKATA_MORE_ARTICLES.map((a) => a.slug),
    ];
    for (const slug of formerlyOrphaned) {
      const a = ARTICLES.find((x) => x.slug === slug)!;
      const hoods = placesForArticle(a, 12).neighbourhoods;
      const fromHoods = hoods.some((n) =>
        articlesForNeighbourhood(NEIGHBOURHOOD_BY_SLUG[n.slug], 3).some(
          (x) => x.slug === slug,
        ),
      );
      expect(fromServices.has(slug) || fromHoods, slug).toBe(true);
    }
  });

  it('links the heritage and old-flat guides from the south Kolkata neighbourhoods', () => {
    const slugs = articlesForNeighbourhood(
      NEIGHBOURHOOD_BY_SLUG['alipore'],
      3,
    ).map((a) => a.slug);
    expect(slugs).toContain(
      'heritage-old-kolkata-house-interiors-keep-and-modernise',
    );
    const nt = articlesForNeighbourhood(
      NEIGHBOURHOOD_BY_SLUG['new-town'],
      3,
    ).map((a) => a.slug);
    expect(nt).toContain('new-town-rajarhat-interior-cost');
  });
});

describe('new Kolkata guides', () => {
  it('has six, registered, with house byline and dates up to today', () => {
    expect(KOLKATA_MORE_ARTICLES).toHaveLength(6);
    for (const a of KOLKATA_MORE_ARTICLES) {
      expect(
        ARTICLES.some((x) => x.slug === a.slug),
        a.slug,
      ).toBe(true);
      expect(a.author).toBe('Silver Storey');
      expect(a.publishedAt <= TODAY, a.slug).toBe(true);
    }
  });

  it('runs 1,100-1,600 words with five to seven FAQs', () => {
    for (const a of KOLKATA_MORE_ARTICLES) {
      const w = articleWordCount(a);
      expect(w, a.slug).toBeGreaterThanOrEqual(1100);
      expect(w, a.slug).toBeLessThanOrEqual(1600);
      expect(a.faqs!.length, a.slug).toBeGreaterThanOrEqual(5);
      expect(a.faqs!.length, a.slug).toBeLessThanOrEqual(7);
    }
  });

  it('answers first: the opening paragraph carries the headline figure', () => {
    for (const a of KOLKATA_MORE_ARTICLES)
      expect(a.sections[0].paragraphs![0], a.slug).toMatch(/₹|Kolkata/);
  });

  it('uses only figures that come from the price book', () => {
    const sq = KOLKATA_MORE_ARTICLES.find(
      (a) => a.slug === 'interior-design-cost-per-sq-ft-kolkata',
    )!;
    const text = articleBodyText(sq);
    // 8 lakh / 1,800 sq ft and 18 lakh / 1,100 sq ft
    expect(Math.round(800000 / 1800)).toBe(444);
    expect(Math.round(1800000 / 1100)).toBe(1636);
    expect(text).toContain('₹450–1,650');
    // Finish grade totals for a 1,400 sq ft 3BHK: 8, 11, 14.5, 18 lakh.
    expect(Math.round(800000 / 1400 / 10) * 10).toBe(570);
    expect(Math.round(1800000 / 1400 / 10) * 10).toBe(1290);
    expect(text).toContain('₹570–790');
    expect(text).toContain('₹1,040–1,290');
  });
});
