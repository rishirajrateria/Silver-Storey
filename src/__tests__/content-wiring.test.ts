import { describe, expect, it } from 'vitest';
import { SERVICES } from '@/lib/services';
import { ARTICLES } from '@/lib/blog';
import { BLOG_CATEGORIES } from '@/lib/blog/categories';

describe('new content is wired in', () => {
  it('every service has at least seven FAQs and no duplicate question', () => {
    for (const s of SERVICES) {
      expect(s.faqs.length, s.slug).toBeGreaterThanOrEqual(7);
      const qs = s.faqs.map((f) => f.question.trim().toLowerCase());
      expect(new Set(qs).size, `${s.slug} duplicate question`).toBe(qs.length);
    }
  });

  it('blog has the new articles, unique slugs, valid categories, titles that fit', () => {
    expect(ARTICLES.length).toBeGreaterThanOrEqual(30);
    const slugs = ARTICLES.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const cats = new Set(BLOG_CATEGORIES.map((c) => c.slug));
    for (const a of ARTICLES) {
      expect(cats.has(a.category), `${a.slug} category`).toBe(true);
      // Older articles are trimmed to fit by fitTitle at render time; new ones must already fit.
      const isNew = a.publishedAt >= '2026-10-15';
      if (isNew)
        expect(a.title.length, `${a.slug} title`).toBeLessThanOrEqual(65);
      if (isNew)
        expect(
          a.description.length,
          `${a.slug} description`,
        ).toBeLessThanOrEqual(160);
      if (isNew)
        expect((a.faqs ?? []).length, `${a.slug} faqs`).toBeGreaterThanOrEqual(
          3,
        );
    }
  });
});
