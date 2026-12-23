import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/seo/PageShell';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQSection from '@/components/seo/FAQSection';
import CTASection from '@/components/seo/CTASection';
import { PageHero, Prose } from '@/components/seo/Prose';
import JsonLd from '@/lib/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import {
  breadcrumbSchema,
  faqSchema,
  graph,
  itemListSchema,
  webPageSchema,
  type FAQ,
} from '@/lib/seo/schema';
import { SITE } from '@/lib/seo/site';
import { getProjectPageLinks } from '@/lib/db/content';
import {
  SERVICES,
  SERVICE_CATEGORIES,
  servicePath,
  serviceKolkataPath,
  serviceSiliguriPath,
} from '@/lib/services';
import { formatINR } from '@/lib/locations/content';

export const revalidate = 3600;

const PATH = '/services';
const TITLE = 'Interior Design Services in Kolkata | Silver Storey';
const DESCRIPTION =
  'Interior design services in Kolkata and West Bengal: full homes, 1 to 4BHK, kitchens, wardrobes, villas and offices, with prices and free 3D design.';

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const FAQS: FAQ[] = [
  {
    question: 'Do you charge a design fee?',
    // The one commitment sentence from site.ts, so this answer never drifts
    // from the pricing page or the FAQ on a city page.
    answer: `No. ${SITE.commitment} You pay only for execution as per the itemised quote you approve.`,
  },
  {
    question: 'Can I combine services?',
    answer:
      'Yes. Most clients combine a modular kitchen with wardrobes and a living room package, or choose a full home package that includes everything. Each line item is priced separately so you can adjust scope.',
  },
  {
    question: 'Which brands do you use?',
    answer:
      'Greenply plywood, Hettich and Ebco hardware, Asian Paints, Havells electricals, Philips lighting, Kohler sanitaryware and Evara fittings, among others.',
  },
  {
    question: 'What warranty do you provide?',
    answer:
      'A 10-year warranty on modular components and workmanship, detailed on our Terms & Conditions page.',
  },
];

export default async function ServicesPage() {
  const projectPages = await getProjectPageLinks();
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: PATH },
  ];
  const jsonLd = graph(
    webPageSchema({
      name: TITLE,
      description: DESCRIPTION,
      path: PATH,
      type: 'CollectionPage',
    }),
    breadcrumbSchema(crumbs),
    itemListSchema({
      name: 'Interior design services',
      items: SERVICES.flatMap((s) => [
        { name: `${s.name} in Kolkata`, path: serviceKolkataPath(s) },
        { name: `${s.name} in Siliguri`, path: serviceSiliguriPath(s) },
      ]),
    }),
    faqSchema(FAQS),
  );

  return (
    <PageShell projectPages={projectPages}>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow="Kolkata and West Bengal · services & pricing"
        title="Interior Design Services in Kolkata and West Bengal"
        subtitle="Everything from a single wardrobe to a complete villa: designed in 3D, priced line by line, delivered within 45 days of design sign-off and backed by a 10-year warranty on modular components and workmanship."
      >
        <Breadcrumbs items={crumbs} />
      </PageHero>

      <section className="mx-auto max-w-4xl px-6 py-10">
        <Prose>
          <p>
            Silver Storey is a Kolkata interior design studio with its head
            office and workshop in Tangra. Each service is a clearly scoped,
            itemised package. Pick a room, a home size or a complete package
            below: the Kolkata page for each service shows the starting price,
            what is included and the questions Kolkata homes raise, the Siliguri
            page covers the same service for Siliguri homes (served from
            Kolkata), and a general page explains the materials and process.
          </p>
        </Prose>
      </section>

      {SERVICE_CATEGORIES.map((cat) => {
        const list = SERVICES.filter((s) => s.category === cat.key);
        if (!list.length) return null;
        return (
          <section
            key={cat.key}
            className="mx-auto max-w-6xl px-6 py-10"
            aria-labelledby={`cat-${cat.key}`}
          >
            <h2
              id={`cat-${cat.key}`}
              className="mb-6 text-2xl font-bold tracking-tight text-black sm:text-3xl"
            >
              {cat.label}
            </h2>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((s) => (
                <li key={s.slug}>
                  <div className="glass-panel glass-lift flex h-full flex-col rounded-xl p-6">
                    <h3 className="mb-2 text-lg font-bold text-black">
                      <Link
                        href={serviceKolkataPath(s)}
                        className="underline-offset-2 hover:underline"
                      >
                        {s.name} in Kolkata
                      </Link>
                    </h3>
                    <p className="mb-4 line-clamp-3 flex-1 text-sm text-black/60">
                      {s.description}
                    </p>
                    {s.startingPriceINR && (
                      <span className="text-sm font-semibold text-[#6b1a1a]">
                        {s.category === 'commercial'
                          ? `Kolkata, from ₹${s.startingPriceINR.toLocaleString('en-IN')}/sq ft`
                          : `Kolkata, from ${formatINR(s.startingPriceINR)}`}
                      </span>
                    )}
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-black/60">
                      <Link
                        href={serviceSiliguriPath(s)}
                        className="underline underline-offset-2"
                      >
                        {s.shortName} in Siliguri
                      </Link>
                      <Link
                        href={servicePath(s)}
                        className="underline underline-offset-2"
                      >
                        Materials and process
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <FAQSection faqs={FAQS} />
      <CTASection />
    </PageShell>
  );
}
