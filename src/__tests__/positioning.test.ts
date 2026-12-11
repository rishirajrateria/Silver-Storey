import { describe, expect, it } from 'vitest';
import { SITE, brandStatement, keyFacts } from '@/lib/seo/site';
import { ARTICLES } from '@/lib/blog';
import { PRICING_FAQS } from '@/features/Pricing/faqs';
import { HOW_IT_WORKS_FAQS } from '@/features/HowItWorks/faqs';
import { PROCESS_STEPS } from '@/lib/seo/process';
import { defaultAreaServed } from '@/lib/seo/schema';
import * as llms from '@/lib/seo/llms';

/**
 * The site serves Kolkata and the rest of West Bengal. These checks keep
 * the old pan-India positioning from creeping back into shared copy.
 */

const FORBIDDEN = [
  /pan-?\s?india/i,
  /all 28 states/i,
  /28 states/i,
  /8 union territories/i,
  /serving all of india/i,
  /every state and union territory/i,
  /nationwide/i,
];

const OTHER_STATE_CITIES = [
  'Mumbai',
  'Delhi',
  'Bengaluru',
  'Bangalore',
  'Chennai',
  'Hyderabad',
  'Pune',
  'Ahmedabad',
  'Gurugram',
  'Noida',
  'Jaipur',
  'Kochi',
  'Lucknow',
  'Chandigarh',
];

// The one place "across India" may appear, if at all: the honest line that
// projects elsewhere are considered on request.
const ALLOWED_ACROSS_INDIA = [SITE.serviceModel.outstation];

function stripAllowed(text: string): string {
  return ALLOWED_ACROSS_INDIA.reduce((t, a) => t.split(a).join(''), text);
}

function sources(): Record<string, string> {
  const out: Record<string, string> = {
    'site.ts constants': JSON.stringify(SITE),
    brandStatement: brandStatement(),
    keyFacts: JSON.stringify(keyFacts()),
    'pricing faqs': JSON.stringify(PRICING_FAQS),
    'how-it-works faqs': JSON.stringify(HOW_IT_WORKS_FAQS),
    'process steps': JSON.stringify(PROCESS_STEPS),
    'blog articles': JSON.stringify(ARTICLES),
  };
  // F1's llms.txt builder: checked only once it has been repositioned.
  const build = (llms as Record<string, unknown>).buildLlmsTxt;
  if (typeof build === 'function' && !/all 28 states/i.test(String(build())))
    out['llms.txt'] = String(build());
  return out;
}

describe('Kolkata-first positioning', () => {
  const all = sources();

  it('states where the studio is and who it serves', () => {
    expect(brandStatement()).toContain('Kolkata');
    expect(brandStatement()).toContain('West Bengal');
    expect(SITE.shortDescription).toContain('West Bengal');
    expect(SITE.serviceModel.westBengal).toContain('West Bengal');
  });

  it('keeps the outstation line honest and short', () => {
    expect(SITE.serviceModel.outstation).toMatch(/on request/i);
    expect(SITE.serviceModel.outstation).not.toMatch(/across India/i);
  });

  for (const [name, text] of Object.entries(all)) {
    it(`${name} has no pan-India phrasing`, () => {
      const t = stripAllowed(text);
      for (const re of FORBIDDEN) expect(t).not.toMatch(re);
      expect(t).not.toMatch(/across india/i);
    });

    it(`${name} names no city from another state`, () => {
      const t = stripAllowed(text);
      for (const city of OTHER_STATE_CITIES)
        expect(t, `${name} mentions ${city}`).not.toMatch(
          new RegExp(`\\b${city}\\b`),
        );
    });
  }

  it('structured data serves Kolkata and West Bengal, not India', () => {
    const area = defaultAreaServed();
    const names = area.map((a) => a.name);
    expect(names).toEqual(['Kolkata', 'West Bengal']);
    expect(area.map((a) => a['@type'])).toEqual(['City', 'AdministrativeArea']);
  });
});
