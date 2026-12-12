import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { SITE } from '@/lib/seo/site';
import { PROCESS_STEPS } from '@/lib/seo/process';
import { buildLlmsTxt } from '@/lib/seo/llms';
import { LastUpdated } from '@/components/seo/Prose';
import CTASection from '@/components/seo/CTASection';
import Footer from '@/features/Hero/components/Footer';
import HeroHeader from '@/features/Hero/components/HeroHeader';
import { HOW_IT_WORKS_FAQS } from '@/features/HowItWorks/faqs';

/** What the CMS returns; each test sets it before the page code runs. */
const cms = {
  testimonials: [] as unknown[],
  projects: [] as unknown[],
  lookbooks: [] as unknown[],
  categories: [] as { slug: string; images: unknown[] }[],
};

vi.mock('@/lib/db/content', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/db/content')>();
  return {
    ...actual,
    getTestimonials: async () => cms.testimonials,
    getProjectPageSummaries: async () => cms.projects,
    getAllProjectSlugs: async () => [],
    getLookbooks: async () => cms.lookbooks,
    getCategoriesWithImages: async () => cms.categories,
    getProjectPageLinks: async () => [],
  };
});

beforeEach(() => {
  cms.testimonials = [];
  cms.projects = [];
  cms.lookbooks = [];
  cms.categories = [{ slug: 'kitchen', images: [] }];
});

const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;/g, "'")
    .replace(/\s+/g, ' ');

describe('empty hub pages', () => {
  it('are noindex until they have content, and the metadata promises nothing', async () => {
    const projects = await import('@/app/(site)/projects/page');
    const gallery = await import('@/app/(site)/gallery/page');
    const lookbooks = await import('@/app/(site)/lookbooks/page');
    for (const page of [projects, gallery, lookbooks]) {
      const m = await page.generateMetadata();
      expect(m.robots).toMatchObject({ index: false, follow: true });
      const d = String(m.description);
      expect(d).toMatch(/not (been )?published|not published/i);
      expect(d).not.toMatch(/download|browse finished|finished rooms/i);
    }
  });

  it('become indexable as soon as content exists', async () => {
    cms.projects = [{ slug: 'a', title: 'A' }];
    cms.lookbooks = [{ id: '1', slug: 'l', title: 'L' }];
    cms.categories = [{ slug: 'kitchen', images: [{ id: 1 }] }];
    const projects = await import('@/app/(site)/projects/page');
    const gallery = await import('@/app/(site)/gallery/page');
    const lookbooks = await import('@/app/(site)/lookbooks/page');
    for (const page of [projects, gallery, lookbooks]) {
      const m = await page.generateMetadata();
      expect(m.robots).toMatchObject({ index: true });
    }
  });

  it('stay out of the sitemap while empty, and enter it with content', async () => {
    const { default: sitemap } = await import('@/app/sitemap');
    const urls = async () =>
      (await sitemap({ id: Promise.resolve('0') })).map((e) => e.url);
    const empty = await urls();
    for (const path of ['/projects', '/gallery', '/lookbooks', '/reviews'])
      expect(empty).not.toContain(`${SITE.url}${path}`);
    expect(empty).toContain(`${SITE.url}/pricing-structure`);

    cms.testimonials = [{ id: 1 }];
    cms.projects = [{ slug: 'a' }];
    cms.lookbooks = [{ id: '1', slug: 'l', updatedAt: new Date() }];
    cms.categories = [{ slug: 'kitchen', images: [{ id: 1 }] }];
    const full = await urls();
    for (const path of ['/projects', '/gallery', '/lookbooks', '/reviews'])
      expect(full).toContain(`${SITE.url}${path}`);
  });

  it('the lookbooks page makes no download or FAQ promise while empty', async () => {
    const { default: Page } = await import('@/app/(site)/lookbooks/page');
    const html = renderToStaticMarkup(await Page());
    expect(html).not.toContain('FAQPage');
    expect(text(html)).not.toMatch(/PDF opens|Enter your name/i);
    expect(text(html)).toContain('No lookbooks are published yet');
  });

  it('llms.txt links only the CMS pages that have content', () => {
    expect(buildLlmsTxt()).not.toMatch(/\/(lookbooks|projects|reviews)\)/);
    const withAll = buildLlmsTxt({
      lookbooks: true,
      projects: true,
      reviews: true,
    });
    for (const p of ['lookbooks', 'projects', 'reviews'])
      expect(withAll).toContain(`/${p})`);
  });
});

describe('free versus booking token wording', () => {
  it('no page says the 3D design is free "before you commit"', () => {
    const cta = text(renderToStaticMarkup(<CTASection />));
    expect(cta).toContain(SITE.commitment);
    expect(cta).not.toMatch(/before you commit|before any commitment/i);
    expect(JSON.stringify(HOW_IT_WORKS_FAQS)).not.toMatch(/at no cost/i);
  });

  it('the process names the booking token and ties the 45 days to sign-off', () => {
    const names = PROCESS_STEPS.map((s) => s.name).join(' | ');
    expect(names).toContain('Booking token');
    expect(PROCESS_STEPS.at(-1)?.name).toMatch(/45 days of sign-off/);
    expect(JSON.stringify(PROCESS_STEPS)).not.toMatch(/your home is handed/i);
  });

  it('the 3D page has no invented turnaround, revision or client claims', async () => {
    const { default: Page } =
      await import('@/app/(site)/3d-visualisation/page');
    const t = text(renderToStaticMarkup(await Page()));
    expect(t).not.toMatch(/7.10 days|2.3 working days|Unlimited revisions/i);
    expect(t).not.toMatch(/clients consistently|to the centimetre/i);
    expect(t).not.toMatch(/gallery on this page/i);
  });
});

describe('trust summaries stay inside site.ts', () => {
  it('warranty and turnkey pages state the register and claim windows once, from SITE', async () => {
    const { default: Warranty } = await import('@/app/(site)/warranty/page');
    const w = text(renderToStaticMarkup(await Warranty()));
    expect(w).toContain(`within ${SITE.warranty.registerWithinDays} days`);
    expect(w).toContain(`within ${SITE.warranty.claimWithinDays} days`);
    expect(w).not.toMatch(
      /within 7 days of noticing|from the date of possession/i,
    );
    expect(w).toContain(`Last updated:`);
  });

  it('turnkey inclusions match the calculator: add-ons are not listed as included', async () => {
    const { default: Turnkey } =
      await import('@/app/(site)/turnkey-interiors/page');
    const t = text(renderToStaticMarkup(await Turnkey()));
    expect(t).not.toMatch(/Painting, wallpaper and wall panelling/);
    expect(t).not.toMatch(/Loose furniture, curtains and décor styling/);
    expect(t).toMatch(/painting & wall finishes/i);
    expect(t).toMatch(/quoted separately|separate line items/i);
  });

  it('price and policy pages show a visible last-updated date', async () => {
    expect(text(renderToStaticMarkup(<LastUpdated />))).toContain(
      '12 December 2026',
    );
    const { default: Pricing } =
      await import('@/app/(site)/pricing-structure/page');
    expect(text(renderToStaticMarkup(await Pricing()))).toContain(
      'Last updated: 12 December 2026',
    );
    const { default: Terms } =
      await import('@/app/(site)/terms-conditions/page');
    expect(text(renderToStaticMarkup(await Terms()))).toContain(
      'Last updated: 12 December 2026',
    );
  });

  it('pricing page has no legacy filler', async () => {
    const { default: Pricing } =
      await import('@/app/(site)/pricing-structure/page');
    const t = text(renderToStaticMarkup(await Pricing()));
    expect(t).not.toMatch(
      /pride ourselves|hassle-free|exceptional service|comprehensive payment plan/i,
    );
  });
});

describe('privacy policy', () => {
  it('mentions the lookbook form only when a lookbook exists', async () => {
    const { default: Privacy } =
      await import('@/app/(site)/privacy-policy/page');
    expect(text(renderToStaticMarkup(await Privacy()))).not.toMatch(
      /Lookbook download/,
    );
    cms.lookbooks = [{ id: '1', slug: 'l', title: 'L' }];
    expect(text(renderToStaticMarkup(await Privacy()))).toMatch(
      /Lookbook download/,
    );
  });
});

describe('accuracy of place and brand wording', () => {
  it('no showroom or network wording in site facts or llms.txt', () => {
    const blob = `${SITE.serviceModel.hq} ${buildLlmsTxt()}`;
    // "Showroom" is a service name (retail fit-outs); the studio has none.
    expect(blob).not.toMatch(/showroom (appointment|visit)/i);
    expect(blob).not.toMatch(/in our network/i);
    expect(blob).not.toMatch(/does not take up projects outside/i);
    expect(blob).toContain(SITE.serviceModel.outstation);
  });

  it('the brand strip says what the brands are', async () => {
    const { default: Brands } =
      await import('@/features/Hero/components/BrandsMarquee');
    const t = text(renderToStaticMarkup(<Brands />));
    expect(t).not.toMatch(/global brands/i);
  });
});

describe('home and contact', () => {
  it('the home hero offers a free estimate and a call without scrolling', () => {
    const t = renderToStaticMarkup(<HeroHeader />);
    expect(t).toContain('Get a free estimate');
    expect(t).toContain(`tel:${SITE.phoneE164}`);
    expect(t).not.toMatch(/INTRODUCING THE SILVER STOREY LIVING/i);
    expect(t).toContain(`since ${SITE.foundingYear}`);
  });

  it('the contact page hero heading is the only h1', () => {
    const html = renderToStaticMarkup(
      <Footer
        heading="Contact Silver Storey, interior designers in Tangra, Kolkata"
        headingLevel="h1"
      />,
    );
    expect(html).toMatch(/<h1[^>]*>Contact Silver Storey, interior designers/);
    expect(renderToStaticMarkup(<Footer />)).not.toContain('<h1');
  });

  it('the home and contact descriptions meet the length rule', async () => {
    const contact = await import('@/app/(site)/contact/page');
    const home = await import('@/app/(site)/page');
    const c = String(contact.metadata.description);
    expect(c.length).toBeGreaterThanOrEqual(120);
    expect(c.length).toBeLessThanOrEqual(155);
    expect(c).toMatch(/Kolkata/);
    const h = String(home.metadata.description);
    expect(h.length).toBeGreaterThanOrEqual(130);
    expect(h.length).toBeLessThanOrEqual(155);
  });
});
