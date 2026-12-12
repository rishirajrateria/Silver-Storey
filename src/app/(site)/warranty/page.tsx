import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/seo/PageShell';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQSection from '@/components/seo/FAQSection';
import CTASection from '@/components/seo/CTASection';
import {
  PageHero,
  Prose,
  FeatureList,
  LastUpdated,
} from '@/components/seo/Prose';
import JsonLd from '@/lib/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import {
  breadcrumbSchema,
  faqSchema,
  graph,
  webPageSchema,
  type FAQ,
} from '@/lib/seo/schema';
import { SITE } from '@/lib/seo/site';
import { getProjectPageLinks } from '@/lib/db/content';

export const revalidate = 3600;

const { warranty } = SITE;

const PATH = '/warranty';
const TITLE = `${warranty.termYears}-Year Warranty on Kolkata Interiors | Silver Storey`;
const DESCRIPTION = `What the ${warranty.termYears}-year warranty on Silver Storey modular kitchens and wardrobes in Kolkata covers, what it excludes, and how to register and claim.`;

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

/** The one-line policy, built from SITE so it can never drift from the Terms. */
const IN_SHORT = `In short: ${warranty.termYears} years on ${warranty.covers}. Register within ${warranty.registerWithinDays} days of handover and lodge a claim within ${warranty.claimWithinDays} days of noticing a defect. Not covered: ${warranty.excludes}. The Terms & Conditions hold the detailed clauses and govern every claim.`;

/** Plain-language summary of the coverage table in the Terms & Conditions. */
const MODULAR_CLAIM =
  'Component replaced free of charge; labour, installation and transport as per the Terms';

const COVERAGE = [
  {
    item: 'Modular cabinets, shutters, drawers and panels',
    term: `${warranty.termYears} years`,
    claim: MODULAR_CLAIM,
  },
  {
    item: 'Hardware and accessories (hinges, channels, baskets, handles)',
    term: `${warranty.termYears} years`,
    claim: MODULAR_CLAIM,
  },
  {
    item: 'Painting (where painted area exceeds 500 sq ft)',
    term: 'See the Terms',
    claim: 'Replacement paint and rectification of the affected portion',
  },
  {
    item: 'Gypsum false ceiling (where area exceeds 150 sq ft)',
    term: '6 months on standard gypsum',
    claim: 'Repair and re-application in the affected portion',
  },
  {
    item: 'Electrical work (where value exceeds ₹50,000)',
    term: 'See the Terms',
    claim: 'Replacement material and labour to set right the failure',
  },
  {
    item: 'Plumbing work (where value exceeds ₹50,000)',
    term: 'See the Terms',
    claim:
      'Replacement or rectification of the affected portion, as per the Terms',
  },
  {
    item: 'Décor, appliances, lighting, fittings and furnishings',
    term: 'Manufacturer’s warranty',
    claim: 'Processed with the brand on your behalf',
  },
];

const FAQS: FAQ[] = [
  {
    question: 'How do I register my warranty?',
    answer: `Call ${SITE.phoneDisplay} within ${warranty.registerWithinDays} days of handover and share your project details. The Terms & Conditions set out exactly when the warranty starts.`,
  },
  {
    question: 'How do I make a claim?',
    answer: `Call ${SITE.phoneDisplay} or email ${SITE.email} and lodge the claim within ${warranty.claimWithinDays} days of noticing the defect; the Terms set out the notification steps. A Silver Storey representative inspects the issue and decides whether to repair on site or replace the component.`,
  },
  {
    question: 'What is not covered?',
    answer: `The warranty does not cover ${warranty.excludes}.`,
  },
  {
    question: 'Does the warranty transfer if I sell the home?',
    answer:
      'No. Coverage applies while the product is owned by the original purchaser and remains in its original installed position.',
  },
  {
    question: `Does a replacement restart the ${warranty.termYears} years?`,
    answer: `No. A replaced part is covered only for the remainder of the original term, so the total does not go beyond ${warranty.termYears} years. The Terms have the clause.`,
  },
];

export default async function WarrantyPage() {
  const projectPages = await getProjectPageLinks();
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Warranty', path: PATH },
  ];
  const jsonLd = graph(
    webPageSchema({
      name: TITLE,
      description: DESCRIPTION,
      path: PATH,
      dateModified: SITE.policyUpdated,
    }),
    breadcrumbSchema(crumbs),
    faqSchema(FAQS),
  );

  return (
    <PageShell projectPages={projectPages}>
      <div>
        <JsonLd data={jsonLd} />
        <PageHero
          eyebrow="Warranty"
          title={`Our ${warranty.termYears}-Year Warranty`}
          subtitle={`Every modular kitchen, wardrobe and storage unit we build is covered for ${warranty.termYears} years — ${warranty.covers}. A failed component is replaced free of charge; labour, installation and transport on a claim follow the Terms. Here is exactly what that means.`}
        >
          <Breadcrumbs items={crumbs} />
        </PageHero>
        <div className="mx-auto max-w-5xl px-6">
          <LastUpdated />
        </div>

        <section className="mx-auto max-w-5xl px-6 pt-2 pb-6">
          <p className="glass-panel rounded-xl px-6 py-4 text-sm leading-relaxed text-black sm:text-base">
            {IN_SHORT}
          </p>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-10">
          <div className="glass-panel overflow-hidden rounded-xl">
            <table className="w-full text-left text-sm sm:text-base">
              <thead className="bg-black text-white">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    What is covered
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Term
                  </th>
                  <th
                    scope="col"
                    className="hidden px-5 py-3 font-semibold sm:table-cell"
                  >
                    Claim
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10">
                {COVERAGE.map((row) => (
                  <tr key={row.item}>
                    <td className="px-5 py-3 text-black">{row.item}</td>
                    <td className="px-5 py-3 font-semibold whitespace-nowrap text-[#6b1a1a]">
                      {row.term}
                    </td>
                    <td className="hidden px-5 py-3 text-black/60 sm:table-cell">
                      {row.claim}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-black/50">
            Summary only. The{' '}
            <Link
              href="/terms-conditions"
              className="underline underline-offset-2"
            >
              full Terms &amp; Conditions
            </Link>{' '}
            govern every claim.
          </p>
        </section>

        <section className="mx-auto max-w-4xl px-6 py-10">
          <Prose>
            <h2>Why we can offer ten years</h2>
            <p>
              Our modular units are manufactured in our own workshop in Tangra,
              Kolkata, and installed by our execution teams, so one company
              answers for both the product and its installation. The{' '}
              {warranty.termYears}-year term covers {warranty.covers}.
            </p>
            <h2>How it works</h2>
          </Prose>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <FeatureList
              title="Registering"
              columns={1}
              items={[
                `Call ${SITE.phoneDisplay} within ${warranty.registerWithinDays} days of handover`,
                'Share your project reference and contact details',
                'Keep your handover documents — they identify your components',
              ]}
            />
            <FeatureList
              title="Claiming"
              columns={1}
              items={[
                'Call or email us as soon as you notice a defect',
                `Lodge the claim within ${warranty.claimWithinDays} days of discovery`,
                'A representative inspects and repairs on site or replaces the part',
              ]}
            />
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-6 py-10">
          <Prose>
            <h2>Keeping your warranty valid</h2>
            <ul>
              <li>
                Use the units for normal domestic purposes and keep them in
                their original position.
              </li>
              <li>
                Avoid continuous water contact and harsh or abrasive cleaners on
                shutters and panels.
              </li>
              <li>
                Do not modify, re-drill or relocate units without Silver Storey.
              </li>
              <li>
                Ask us before any third-party electrical or plumbing work near
                modular units.
              </li>
            </ul>
            <p>
              Countertops, appliances, sanitaryware, fittings and lighting carry
              their manufacturers’ own warranty; the Terms explain how we
              process those claims with the brand.
            </p>
          </Prose>
        </section>

        <FAQSection faqs={FAQS} />
        <CTASection
          title="Plan your interiors with Silver Storey"
          subtitle={SITE.commitment}
        />
      </div>
    </PageShell>
  );
}
