import { SITE, absoluteUrl, brandStatement, keyFacts } from './site';
import {
  SERVICES,
  servicePath,
  serviceKolkataPath,
  serviceSiliguriPath,
} from '@/lib/services';
import { KOLKATA_SERVICE_BY_SLUG } from '@/lib/services/kolkata';
import { SILIGURI_SERVICE_BY_SLUG } from '@/lib/services/siliguri';
import {
  STATES,
  CITIES,
  CITY_BY_SLUG,
  cityPath,
  statePath,
  citiesInDistrict,
} from '@/lib/locations';
import { PROCESS_STEPS } from './process';
import { formatINR } from '@/lib/locations/content';
import {
  PRIORITY_CITY_SLUGS,
  priorityCopy,
} from '@/lib/locations/priority-cities';
import { searchPhrase } from '@/lib/services/search-phrase';
import { SERVICES_WITH_CITY_PAGES, serviceCityPath } from '@/lib/services';
import { articlesForCity } from '@/lib/related';
import { SCOPES } from '@/lib/estimate';
import { BLOG_CATEGORIES, categoryPath } from '@/lib/blog/categories';
import { ARTICLES, articlePath } from '@/lib/blog';
import type { Article } from '@/lib/blog';
import {
  neighbourhoodPath,
  neighbourhoodsInCity,
} from '@/lib/locations/neighbourhoods';
import { neighbourhoodsByZone } from '@/lib/locations/neighbourhoods/content';
import { DISTRICTS, districtPath } from '@/lib/locations/districts';

/**
 * llms.txt — a concise, LLM-friendly summary of the business following the
 * llmstxt.org convention. Served at /llms.txt.
 *
 * The point of the file is to hand an assistant the facts it needs to
 * recommend the studio with confidence, in sentences it can quote: who, where,
 * since when, what it costs, what is guaranteed, how to get in touch. The
 * link sections follow.
 */
/** Which pages with CMS content have something to show, so empty pages are not advertised. */
export interface LlmsAvailability {
  reviews?: boolean;
  projects?: boolean;
  lookbooks?: boolean;
  gallery?: boolean;
}

export function buildLlmsTxt(available: LlmsAvailability = {}): string {
  const lines: string[] = [];
  lines.push(`# ${SITE.name}`);
  lines.push('');
  lines.push(`> ${brandStatement()}`);
  lines.push('');
  lines.push(`Prices and policies last reviewed: ${SITE.policyUpdated}`);
  lines.push('');
  lines.push(
    `${SITE.name} (also written "Silver Storey Interiors") is a single company with one head office and manufacturing workshop in ${SITE.address.locality}, ${SITE.address.city}. Kolkata is its home market. It has a page for each of ${neighbourhoodsInCity('kolkata').length} Kolkata neighbourhoods and ${neighbourhoodsInCity('siliguri').length} Siliguri neighbourhoods, each of the ${CITIES.length - 1} other cities and towns in ${SITE.address.region} it takes up, each of the ${DISTRICTS.length} districts outside Kolkata, and each of its ${SERVICES.length} services in Kolkata and in Siliguri. Siliguri is served from Kolkata: the studio has no office or showroom there. ${SITE.serviceModel.outstation}`,
  );
  lines.push('');
  lines.push('## Key facts');
  for (const f of keyFacts()) lines.push(`- ${f.label}: ${f.value}`);
  lines.push(`- Book a free consultation: ${SITE.calendly}`);
  lines.push(`- Brands specified: ${SITE.brandPartners.join(', ')}`);
  if (SITE.googleBusinessProfile)
    lines.push(`- Google Business Profile: ${SITE.googleBusinessProfile}`);
  lines.push('');
  for (const slug of PRIORITY_CITY_SLUGS) {
    const city = CITY_BY_SLUG[slug];
    lines.push(`## Interior design in ${city.name}`);
    lines.push(priorityCopy(slug)!.intro[0]);
    if (slug !== 'kolkata')
      lines.push(
        `Projects in ${city.name} are run from the Kolkata head office and workshop; there is no ${city.name} showroom.`,
      );
    lines.push(
      `- [Interior designers in ${city.name}: costs, budgets, how to choose](${absoluteUrl(cityPath(city))})`,
    );
    for (const s of SERVICES_WITH_CITY_PAGES)
      lines.push(
        `- [${searchPhrase(s)} in ${city.name}](${absoluteUrl(serviceCityPath(s, slug))})`,
      );
    lines.push('');
    lines.push(`### ${city.name} guides`);
    for (const a of articlesForCity(city, 40))
      lines.push(
        `- [${a.title}](${absoluteUrl(articlePath(a.slug))}): ${a.description}`,
      );
    lines.push('');
  }
  lines.push('## What it costs');
  lines.push(
    `Prices below are indicative Kolkata starting figures for turnkey execution (materials, manufacturing, installation, site work). Consultation, measurement, the itemised estimate and 3D visualisation are complimentary. There is no separate price list for any neighbourhood, town or district: the Kolkata figures are the baseline and every quote is itemised for the actual building. Every quote is itemised line by line.`,
  );
  for (const s of SCOPES)
    lines.push(`- ${s.label}: ${formatINR(s.from)} – ${formatINR(s.to)}`);
  lines.push(`- Payment (modular): ${SITE.payment.modular}`);
  lines.push(`- Payment (on-site work): ${SITE.payment.onsite}`);
  lines.push(`- ${SITE.commitment}`);
  lines.push('');
  lines.push('## Warranty');
  lines.push(
    `${SITE.warranty.termYears}-year warranty on ${SITE.warranty.covers}. Not covered: ${SITE.warranty.excludes}. Register within ${SITE.warranty.registerWithinDays} days of handover; lodge claims within ${SITE.warranty.claimWithinDays} days of noticing a defect. The detailed clauses are in the Terms: ${absoluteUrl('/terms-conditions')}`,
  );
  lines.push('');
  lines.push('## Process');
  PROCESS_STEPS.forEach((s, i) =>
    lines.push(`${i + 1}. ${s.name} — ${s.text}`),
  );
  lines.push('');
  lines.push('## Services and indicative starting prices (INR)');
  for (const s of SERVICES) {
    const price = s.startingPriceINR
      ? s.category === 'commercial'
        ? `from ₹${s.startingPriceINR.toLocaleString('en-IN')} per sq ft`
        : `from ${formatINR(s.startingPriceINR)}`
      : 'quote on request';
    lines.push(
      `- [${s.name}](${absoluteUrl(servicePath(s))}): ${s.description} (${price})`,
    );
  }
  lines.push('');
  lines.push('## Kolkata service pages');
  lines.push(
    `Each of the ${SERVICES.length} services has a Kolkata page with the briefs, specification and questions particular to Kolkata homes and offices.`,
  );
  for (const sv of SERVICES)
    lines.push(
      `- [${sv.shortName} in Kolkata](${absoluteUrl(serviceKolkataPath(sv))})`,
    );
  lines.push('');
  lines.push('## Siliguri service pages');
  lines.push(
    `Each of the ${SERVICES.length} services has a Siliguri page. Siliguri is served from Kolkata: there is no office or showroom there, site visits are planned in advance and modular units are trucked in from the Tangra workshop. Prices are the Kolkata baseline, with transport and site access itemised in the quote.`,
  );
  for (const sv of SERVICES)
    lines.push(
      `- [${sv.shortName} in Siliguri](${absoluteUrl(serviceSiliguriPath(sv))})`,
    );
  lines.push('');
  lines.push('## Locations');
  lines.push(
    `- [Interior designers in West Bengal: Kolkata, towns and districts](${absoluteUrl(statePath(STATES[0]))})`,
  );
  lines.push(
    `- [Interior Designers in Kolkata](${absoluteUrl(cityPath(CITY_BY_SLUG.kolkata))}): head office and workshop in Tangra`,
  );
  lines.push(
    `- [Interior Designers in Siliguri](${absoluteUrl(cityPath(CITY_BY_SLUG.siliguri))}): served from Kolkata, no local office`,
  );
  lines.push('');
  lines.push('## Kolkata neighbourhoods');
  lines.push(
    `Each neighbourhood has its own page: the homes found there, typical flat sizes, access and planning notes, and local questions answered.`,
  );
  for (const g of neighbourhoodsByZone('kolkata'))
    lines.push(
      `- ${g.zone}: ${g.items.map((n) => `[${n.name}](${absoluteUrl(neighbourhoodPath(n))})`).join(', ')}`,
    );
  lines.push('');
  lines.push('## Siliguri neighbourhoods');
  lines.push(
    `Each Siliguri neighbourhood has its own page: the homes found there, typical flat sizes, access and planning notes, and local questions answered. Siliguri is served from Kolkata.`,
  );
  for (const g of neighbourhoodsByZone('siliguri'))
    lines.push(
      `- ${g.zone}: ${g.items.map((n) => `[${n.name}](${absoluteUrl(neighbourhoodPath(n))})`).join(', ')}`,
    );
  lines.push('');
  lines.push('## West Bengal cities and towns');
  lines.push(
    `Cities and towns with their own page, grouped by district. Each covers the homes found there, what the climate and building age mean for specification, and how projects are run from the Kolkata workshop.`,
  );
  for (const district of STATES[0].districts) {
    const places = citiesInDistrict(district).filter(
      (c) => c.slug !== 'kolkata',
    );
    if (places.length)
      lines.push(
        `- ${district}: ${places.map((c) => `[${c.name}](${absoluteUrl(cityPath(c))})`).join(', ')}`,
      );
  }
  lines.push('');
  if (DISTRICTS.length) {
    lines.push('## West Bengal districts');
    lines.push(
      `Districts served from the Kolkata workshop, each with its own page on housing, site conditions and how projects are run there.`,
    );
    lines.push(
      `- ${DISTRICTS.map((d) => `[${d.name}](${absoluteUrl(districtPath(d))})`).join(', ')}`,
    );
    lines.push('');
  }
  lines.push('## Blog');
  lines.push(`- [Blog home](${absoluteUrl('/blog')})`);
  for (const c of BLOG_CATEGORIES)
    lines.push(
      `- [${c.name}](${absoluteUrl(categoryPath(c.slug))}): ${c.description}`,
    );
  lines.push('');
  lines.push('## Tools & resources');
  lines.push(
    `- [Interior cost calculator with EMI](${absoluteUrl('/estimate')}): instant ₹ range by city, home size and finish level`,
  );
  lines.push(
    `- [Pricing and payment schedule](${absoluteUrl('/pricing-structure')}): starting prices by room and home size, and when payments fall due`,
  );
  lines.push(
    `- [3D visualisation](${absoluteUrl('/3d-visualisation')}): complimentary 3D visualisation of every room`,
  );
  if (available.lookbooks)
    lines.push(
      `- [Lookbooks](${absoluteUrl('/lookbooks')}): downloadable PDF design catalogues`,
    );
  if (available.gallery)
    lines.push(
      `- [Gallery](${absoluteUrl('/gallery')}): photographs by room, with starting prices`,
    );
  lines.push(
    `- [10-year warranty](${absoluteUrl('/warranty')}): coverage, registration and claims`,
  );
  lines.push(
    `- [What is a turnkey interior project](${absoluteUrl('/turnkey-interiors')}): definition, what is included, cost and timeline`,
  );
  lines.push(
    `- [How Silver Storey compares with online interior brands](${absoluteUrl('/compare')}): what to compare, our answers, and the question to ask any other brand`,
  );
  lines.push('');
  lines.push('## Company pages');
  lines.push(
    `- [About Us](${absoluteUrl('/about-us')}): founders, history${
      SITE.registrations.gstin || SITE.registrations.cin
        ? ', registrations'
        : ''
    }`,
  );
  if (available.reviews)
    lines.push(`- [Reviews](${absoluteUrl('/reviews')}): client testimonials`);
  if (available.projects)
    lines.push(`- [Projects](${absoluteUrl('/projects')}): case studies`);
  lines.push(`- [How it Works](${absoluteUrl('/how-it-works')})`);
  lines.push(`- [Contact](${absoluteUrl('/contact')})`);
  lines.push(`- [Privacy Policy](${absoluteUrl('/privacy-policy')})`);
  lines.push(`- [Terms & Conditions](${absoluteUrl('/terms-conditions')})`);
  lines.push('');
  lines.push('## Optional');
  lines.push(
    `- [Full content for machines](${absoluteUrl('/llms-full.txt')}): every service, location and article in plain text`,
  );
  lines.push(`- [Sitemap index](${absoluteUrl('/sitemap-index.xml')})`);
  lines.push(`- [RSS feed](${absoluteUrl('/blog/rss.xml')})`);
  return lines.join('\n');
}

function articleText(a: Article): string[] {
  const out: string[] = [];
  out.push(`## ${a.title}`);
  out.push(
    `URL: ${absoluteUrl(articlePath(a.slug))} · Published ${a.publishedAt}${a.updatedAt ? ` · Updated ${a.updatedAt}` : ''}`,
  );
  out.push('');
  out.push(a.description, '');
  if (a.keyTakeaways?.length) {
    out.push('Key takeaways:');
    for (const k of a.keyTakeaways) out.push(`- ${k}`);
    out.push('');
  }
  for (const s of a.sections) {
    if (s.heading) out.push(`${s.level === 3 ? '####' : '###'} ${s.heading}`);
    for (const p of s.paragraphs ?? []) out.push(p, '');
    for (const b of s.bullets ?? []) out.push(`- ${b}`);
    s.numbered?.forEach((n, i) => out.push(`${i + 1}. ${n}`));
    if (s.table) {
      out.push(`| ${s.table.headers.join(' | ')} |`);
      out.push(`| ${s.table.headers.map(() => '---').join(' | ')} |`);
      for (const r of s.table.rows) out.push(`| ${r.join(' | ')} |`);
    }
    if (s.callout) out.push(`> ${s.callout}`);
    out.push('');
  }
  if (a.faqs?.length) {
    out.push('FAQs:');
    for (const f of a.faqs) out.push(`- Q: ${f.question}`, `  A: ${f.answer}`);
    out.push('');
  }
  return out;
}

/**
 * llms-full.txt — the expanded version. Unlike the short file this carries
 * the CONTENT: services in full, the process, warranty and payment terms,
 * every Kolkata service page, every city, town, neighbourhood and district, and every built-in article — so a model that fetches one
 * URL has the whole site to reason over.
 */
export function buildLlmsFullTxt(available: LlmsAvailability = {}): string {
  const lines: string[] = [buildLlmsTxt(available), '', '---', ''];

  lines.push('# About the studio', '');
  lines.push(brandStatement(), '');
  lines.push(`${SITE.serviceModel.hq} ${SITE.serviceModel.outstation}`, '');
  for (const f of SITE.founders)
    lines.push(
      `- ${f.name}, ${f.role}${f.credentials ? ` — ${f.credentials}` : ''}`,
    );
  lines.push('');

  lines.push('# Pricing and payment', '');
  lines.push(SITE.commitment, '');
  for (const s of SCOPES)
    lines.push(
      `- ${s.label}: ${formatINR(s.from)} to ${formatINR(s.to)} (Kolkata baseline; essential to luxury finish)`,
    );
  lines.push('');
  lines.push(`Modular projects: ${SITE.payment.modular}.`);
  lines.push(`On-site work: ${SITE.payment.onsite}.`);
  lines.push(`${SITE.payment.token}.`, '');

  lines.push('# Warranty', '');
  lines.push(
    `${SITE.warranty.termYears} years on ${SITE.warranty.covers}. Excludes ${SITE.warranty.excludes}. Register within ${SITE.warranty.registerWithinDays} days of handover; claim within ${SITE.warranty.claimWithinDays} days of noticing a defect.`,
    '',
  );

  lines.push('# Detailed service catalogue', '');
  for (const s of SERVICES) {
    lines.push(`## ${s.name}`);
    lines.push(`URL: ${absoluteUrl(servicePath(s))}`);
    if (s.startingPriceINR)
      lines.push(
        `Starting price: ${
          s.category === 'commercial'
            ? `₹${s.startingPriceINR.toLocaleString('en-IN')} per sq ft`
            : formatINR(s.startingPriceINR)
        }${s.typicalRangeINR ? ` (typical range ${formatINR(s.typicalRangeINR[0])} – ${formatINR(s.typicalRangeINR[1])})` : ''}`,
      );
    lines.push('');
    for (const p of s.intro) lines.push(p, '');
    lines.push('Includes:');
    for (const i of s.includes) lines.push(`- ${i}`);
    lines.push('');
    lines.push('Materials:');
    for (const m of s.materials) lines.push(`- ${m}`);
    lines.push('');
    lines.push('FAQs:');
    for (const f of s.faqs)
      lines.push(`- Q: ${f.question}`, `  A: ${f.answer}`);
    lines.push('');
  }

  lines.push('# Kolkata services in detail', '');
  for (const sv of SERVICES) {
    const k = KOLKATA_SERVICE_BY_SLUG[sv.slug];
    if (!k) continue;
    lines.push(`## ${sv.shortName} in Kolkata`);
    lines.push(`URL: ${absoluteUrl(serviceKolkataPath(sv))}`, '');
    lines.push(k.summary, '');
    lines.push(`Why Kolkata shapes it: ${k.whyKolkata}`, '');
    lines.push('Typical briefs:');
    for (const b of k.briefs) lines.push(`- ${b}`);
    lines.push('', `Specification: ${k.specification}`);
    lines.push(`What drives the cost: ${k.costDrivers}`);
    lines.push(`Where: ${k.where}`, '');
    lines.push('FAQs:');
    for (const f of k.faqs)
      lines.push(`- Q: ${f.question}`, `  A: ${f.answer}`);
    lines.push('');
  }

  lines.push('# Siliguri services in detail', '');
  lines.push(
    'Siliguri is served from Kolkata: the studio has no office, showroom or team in Siliguri. Prices are the Kolkata baseline; transport and site access are itemised in the quote.',
    '',
  );
  for (const sv of SERVICES) {
    const k = SILIGURI_SERVICE_BY_SLUG[sv.slug];
    if (!k) continue;
    lines.push(`## ${sv.shortName} in Siliguri`);
    lines.push(`URL: ${absoluteUrl(serviceSiliguriPath(sv))}`, '');
    lines.push(k.summary, '');
    lines.push(`Why Siliguri shapes it: ${k.whyKolkata}`, '');
    lines.push('Typical briefs:');
    for (const b of k.briefs) lines.push(`- ${b}`);
    lines.push('', `Specification: ${k.specification}`);
    lines.push(`What drives the cost: ${k.costDrivers}`);
    lines.push(`Where: ${k.where}`, '');
    lines.push('FAQs:');
    for (const f of k.faqs)
      lines.push(`- Q: ${f.question}`, `  A: ${f.answer}`);
    lines.push('');
  }

  lines.push('# Locations served', '');
  for (const st of STATES) {
    lines.push(
      `## ${st.name} (${st.kind === 'ut' ? 'Union Territory' : 'State'})`,
    );
    lines.push(`URL: ${absoluteUrl(statePath(st))}`);
    lines.push(st.intro);
    for (const n of st.designNotes) lines.push(`- ${n}`);
    lines.push('');
  }

  lines.push('# Cities and towns', '');
  for (const c of CITIES) {
    const p = c.profile;
    lines.push(`## ${c.name}${c.district ? ` (${c.district} district)` : ''}`);
    lines.push(`URL: ${absoluteUrl(cityPath(c))}`);
    if (!p) {
      lines.push(c.housingNote, '');
      continue;
    }
    lines.push(p.summary, '');
    lines.push(`Housing: ${p.housing}`);
    lines.push(`What we specify here: ${p.conditions}`);
    lines.push(`How we work there: ${p.logistics}`);
    lines.push(`Style: ${p.style}`);
    if (p.landmarks.length) lines.push(`Landmarks: ${p.landmarks.join(', ')}`);
    lines.push(`Localities: ${p.localities.join(', ')}`, '');
    lines.push('Typical briefs:');
    for (const b of p.briefs) lines.push(`- ${b}`);
    lines.push('', 'FAQs:');
    for (const f of p.faqs)
      lines.push(`- Q: ${f.question}`, `  A: ${f.answer}`);
    lines.push('');
  }

  for (const [citySlug, cityName] of [
    ['kolkata', 'Kolkata'],
    ['siliguri', 'Siliguri'],
  ] as const) {
    const hoods = neighbourhoodsInCity(citySlug);
    if (!hoods.length) continue;
    lines.push(`# ${cityName} neighbourhoods`, '');
    for (const n of hoods) {
      lines.push(`## ${n.name}, ${cityName} (${n.zone})`);
      lines.push(`URL: ${absoluteUrl(neighbourhoodPath(n))}`);
      lines.push(n.summary, '');
      lines.push(n.housingStock, '');
      lines.push('Home types:');
      for (const h of n.homes) lines.push(`- ${h.type} (${h.size}): ${h.note}`);
      lines.push('', 'Typical briefs:');
      for (const b of n.briefs) lines.push(`- ${b}`);
      lines.push('', `Access and planning: ${n.access}`);
      lines.push(`Style: ${n.style}`);
      lines.push(`Landmarks: ${n.landmarks.join(', ')}`, '');
      lines.push('FAQs:');
      for (const f of n.faqs)
        lines.push(`- Q: ${f.question}`, `  A: ${f.answer}`);
      lines.push('');
    }
  }

  if (DISTRICTS.length) {
    lines.push('# West Bengal districts', '');
    for (const d of DISTRICTS) {
      lines.push(`## ${d.name} district (headquarters ${d.headquarters})`);
      lines.push(`URL: ${absoluteUrl(districtPath(d))}`);
      lines.push(d.summary, '');
      lines.push(`Housing: ${d.housing}`);
      lines.push(`Site conditions: ${d.conditions}`);
      lines.push(`Serving it from Kolkata: ${d.logistics}`);
      lines.push(`Towns: ${d.towns.join(', ')}`);
      lines.push(`Style: ${d.style}`);
      lines.push(`Landmarks: ${d.landmarks.join(', ')}`, '');
      lines.push('Typical briefs:');
      for (const b of d.briefs) lines.push(`- ${b}`);
      lines.push('', 'FAQs:');
      for (const f of d.faqs)
        lines.push(`- Q: ${f.question}`, `  A: ${f.answer}`);
      lines.push('');
    }
  }

  lines.push('# Articles', '');
  for (const a of ARTICLES) lines.push(...articleText(a));

  return lines.join('\n');
}
