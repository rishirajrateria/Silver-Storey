import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/seo/PageShell';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import CTASection from '@/components/seo/CTASection';
import FAQSection from '@/components/seo/FAQSection';
import LinkGrid from '@/components/seo/LinkGrid';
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
import { getLookbooks, getProjectPageLinks } from '@/lib/db/content';
import { roomLabel } from '@/lib/rooms';
import { SERVICES, servicePath } from '@/lib/services';

export const revalidate = 300;

const PATH = '/lookbooks';
const TITLE = 'Interior Design Lookbooks, Kolkata | Silver Storey';
const DESCRIPTION =
  'Download free Silver Storey lookbooks for Kolkata homes: kitchen, wardrobe, living room and full-home designs with finishes and indicative prices.';
/** While no lookbook is published, the page promises no download. */
const EMPTY_DESCRIPTION =
  'Silver Storey has not published lookbooks yet. See services and starting prices for Kolkata homes, or book a free consultation to plan your own design.';

// A hub that lists nothing is an empty page: crawlable for its links, out of
// the index and the sitemap until the first lookbook is published.
export async function generateMetadata(): Promise<Metadata> {
  const lookbooks = await getLookbooks();
  const hasLookbooks = lookbooks.length > 0;
  return buildMetadata({
    title: TITLE,
    description: hasLookbooks ? DESCRIPTION : EMPTY_DESCRIPTION,
    path: PATH,
    noIndex: !hasLookbooks,
  });
}

/** Only asked once a lookbook can actually be downloaded. */
const FAQS: FAQ[] = [
  {
    question: 'Are the lookbooks free?',
    answer:
      'Yes. Enter your name, phone and email and the PDF opens. We use the details to follow up about your design; see the privacy policy.',
  },
  {
    question: 'Can I get a design from a lookbook made for my home?',
    answer:
      'Yes. Note the page or design name and share it during your free consultation; we adapt it to your measurements and budget.',
  },
];

export default async function LookbooksPage() {
  const [lookbooks, projectPages] = await Promise.all([
    getLookbooks(),
    getProjectPageLinks(),
  ]);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Lookbooks', path: PATH },
  ];
  const hasLookbooks = lookbooks.length > 0;
  const jsonLd = graph(
    webPageSchema({
      name: TITLE,
      description: hasLookbooks ? DESCRIPTION : EMPTY_DESCRIPTION,
      path: PATH,
      type: 'CollectionPage',
    }),
    breadcrumbSchema(crumbs),
    lookbooks.length > 0 &&
      itemListSchema({
        name: 'Silver Storey lookbooks',
        items: lookbooks.map((l) => ({
          name: l.title,
          path: `/lookbooks/${l.slug}`,
        })),
      }),
    hasLookbooks && faqSchema(FAQS),
  );

  return (
    <PageShell projectPages={projectPages}>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow={hasLookbooks ? 'Free downloads' : 'Lookbooks'}
        title="Design Lookbooks"
        subtitle={
          hasLookbooks
            ? 'PDF catalogues of Silver Storey designs for kitchens, wardrobes, living rooms and complete homes, with finishes and indicative prices.'
            : 'No lookbooks are published yet.'
        }
      >
        <Breadcrumbs items={crumbs} />
      </PageHero>

      <section className="mx-auto max-w-6xl px-6 py-8">
        {lookbooks.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center">
            <p className="mb-2 text-lg font-bold text-black">
              No lookbooks are published yet
            </p>
            <p className="mx-auto mb-6 max-w-md text-sm text-black/60">
              For now, see what each service includes and costs, or price your
              own home with the calculator.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/services"
                className="btn-bump inline-flex rounded-full bg-black px-6 py-3 text-sm font-medium text-white"
              >
                Services and prices
              </Link>
              <Link
                href="/estimate"
                className="btn-bump inline-flex rounded-full border border-black/20 px-6 py-3 text-sm font-medium text-black"
              >
                Cost calculator
              </Link>
            </div>
          </div>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {lookbooks.map((l) => (
              <li key={l.id}>
                <Link
                  href={`/lookbooks/${l.slug}`}
                  className="glass-panel glass-lift group flex h-full flex-col overflow-hidden rounded-2xl"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-black/5">
                    {l.coverImageUrl && (
                      <img
                        src={l.coverImageUrl}
                        alt={l.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    {l.roomType && (
                      <span className="mb-2 text-[11px] font-semibold tracking-[0.2em] text-[#6b1a1a] uppercase">
                        {roomLabel(l.roomType) ?? l.roomType}
                      </span>
                    )}
                    <h2 className="mb-2 text-lg font-bold text-black">
                      {l.title}
                    </h2>
                    {l.description && (
                      <p className="mb-4 line-clamp-3 flex-1 text-sm text-black/60">
                        {l.description}
                      </p>
                    )}
                    <span className="text-sm font-medium text-black">
                      Download PDF{l.pages ? ` · ${l.pages} pages` : ''} →
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {hasLookbooks && (
        <section className="mx-auto max-w-4xl px-6 py-10">
          <Prose>
            <h2>What is in a Silver Storey lookbook</h2>
            <p>
              Each lookbook is a themed edit of our designs, with the materials
              and brands behind them. They are made to be shared with family and
              marked up before a consultation, so the first meeting starts with
              a clear brief.
            </p>
          </Prose>
        </section>
      )}

      <LinkGrid
        id="services"
        title="Explore the services behind the designs"
        columns={3}
        items={SERVICES.slice(0, 9).map((s) => ({
          name: s.name,
          path: servicePath(s),
        }))}
      />
      {hasLookbooks && <FAQSection faqs={FAQS} />}
      <CTASection title="Prefer a design made for your home?" />
    </PageShell>
  );
}
