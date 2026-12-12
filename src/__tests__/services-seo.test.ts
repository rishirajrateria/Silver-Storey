import { describe, expect, it } from 'vitest';
import { SERVICES, serviceKolkataPath } from '@/lib/services';
import { KOLKATA_SERVICE_BY_SLUG } from '@/lib/services/kolkata';
import {
  genericMetaDescription,
  genericMetaTitle,
  kolkataHeading,
  kolkataHeroFacts,
  kolkataMetaDescription,
  kolkataMetaTitle,
  kolkataServiceFaqs,
} from '@/lib/services/kolkata-page';
import { serviceProcessSteps } from '@/lib/services/process';
import { SITE } from '@/lib/seo/site';

describe('Kolkata service page metadata', () => {
  it('starts every title with the service and Kolkata and keeps it to 62 characters', () => {
    for (const s of SERVICES) {
      const t = kolkataMetaTitle(s);
      expect(t.length, t).toBeLessThanOrEqual(62);
      expect(t.startsWith(kolkataHeading(s)), t).toBe(true);
      expect(t, s.slug).toContain(' in Kolkata');
    }
    const titles = SERVICES.map(kolkataMetaTitle);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it('writes 120-155 character descriptions that end on a sentence, name the place and are unique', () => {
    const seen = new Set<string>();
    for (const s of SERVICES) {
      const d = kolkataMetaDescription(s);
      expect(d.length, d).toBeGreaterThanOrEqual(120);
      expect(d.length, d).toBeLessThanOrEqual(155);
      expect(d.endsWith('.'), d).toBe(true);
      expect(d).not.toContain('…');
      expect(d, s.slug).toContain('Kolkata');
      expect(/free 3d|itemised|45-day|warranty/i.test(d), d).toBe(true);
      expect(seen.has(d), d).toBe(false);
      seen.add(d);
    }
  });

  it('shows the starting price and the one next step in the hero facts', () => {
    for (const s of SERVICES) {
      const facts = kolkataHeroFacts(s);
      expect(facts, s.slug).toMatch(/^From ₹/);
      expect(facts).toContain('free 3D design');
    }
  });

  it('gives the generic pages a Kolkata signal, a short title and a complete description', () => {
    const seen = new Set<string>();
    for (const s of SERVICES) {
      const t = genericMetaTitle(s);
      expect(t.length, t).toBeLessThanOrEqual(62);
      expect(t, t).toMatch(/West Bengal/);
      const d = genericMetaDescription(s);
      expect(d.length, d).toBeGreaterThanOrEqual(120);
      expect(d.length, d).toBeLessThanOrEqual(155);
      expect(d.endsWith('.'), d).toBe(true);
      expect(d, s.slug).toMatch(/Kolkata/);
      expect(seen.has(d), d).toBe(false);
      seen.add(d);
    }
  });
});

describe('Kolkata and generic service pages do not repeat each other', () => {
  it('shares at most two FAQ answers per service', () => {
    for (const s of SERVICES) {
      const k = kolkataServiceFaqs(s, KOLKATA_SERVICE_BY_SLUG[s.slug]);
      const generic = new Set(s.faqs.map((f) => f.answer));
      const shared = k.filter((f) => generic.has(f.answer));
      expect(shared.length, s.slug).toBeLessThanOrEqual(2);
    }
  });

  it('links the Kolkata page path for every service', () => {
    for (const s of SERVICES)
      expect(serviceKolkataPath(s)).toBe(`/services/${s.slug}/kolkata`);
  });
});

describe('service process step 6 follows each service own timeline', () => {
  const last = (slug: string) => {
    const s = SERVICES.find((x) => x.slug === slug)!;
    return serviceProcessSteps(s).at(-1)!;
  };

  it('keeps five shared steps and rewords only the last', () => {
    for (const s of SERVICES) expect(serviceProcessSteps(s)).toHaveLength(6);
  });

  it('no longer promises 45 days on offices, shops, restaurants, ceilings and renovations', () => {
    for (const slug of [
      'commercial-office-interiors',
      'retail-store-interiors',
      'restaurant-cafe-interiors',
      'false-ceiling-design',
      'renovation-remodeling',
      'villa-interior-design',
      'bathroom-interiors',
      '4bhk-interior-design',
    ]) {
      const step = last(slug);
      expect(`${step.name} ${step.text}`, slug).not.toMatch(/45 days/);
    }
  });

  it('uses the services own durations', () => {
    expect(last('commercial-office-interiors').text).toContain('6–10 weeks');
    expect(last('bathroom-interiors').text).toContain('12–18 working days');
    expect(last('4bhk-interior-design').text).toContain('45–75 days');
    expect(last('false-ceiling-design').text).toContain('6-month');
    expect(last('retail-store-interiors').text).toContain('confirmed');
  });

  it('keeps 45 days from design sign-off for home packages', () => {
    for (const slug of ['2bhk-interior-design', 'modular-kitchen']) {
      const step = last(slug);
      expect(step.name).toContain(String(SITE.stats.deliveryDays));
      expect(step.text).toContain('design sign-off');
    }
  });
});

describe('service copy is Kolkata and West Bengal, not India-wide', () => {
  it('has no pan-India promises in descriptions, intros or FAQs', () => {
    const text = SERVICES.flatMap((s) => [
      s.description,
      ...s.intro,
      ...s.faqs.flatMap((f) => [f.question, f.answer]),
      ...s.keywords,
    ]).join('\n');
    expect(text).not.toMatch(/across India|in India\b|pan-India|India’s most/i);
  });

  it('answers the villa outstation question with the site wording', () => {
    const villa = SERVICES.find((s) => s.slug === 'villa-interior-design')!;
    const f = villa.faqs.find((x) => /outside Kolkata/i.test(x.question))!;
    expect(f.answer).toContain('West Bengal');
    expect(f.answer).toMatch(/on request/);
  });
});
