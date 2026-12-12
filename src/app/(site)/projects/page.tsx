import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import PageShell from '@/components/seo/PageShell';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import CTASection from '@/components/seo/CTASection';
import LinkGrid from '@/components/seo/LinkGrid';
import { PageHero, Prose } from '@/components/seo/Prose';
import CmsImage from '@/features/Gallery/CmsImage';
import {
  MIN_DESCRIPTION,
  summaryExcerpt,
} from '@/features/ProjectPage/description';
import JsonLd from '@/lib/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import {
  breadcrumbSchema,
  graph,
  itemListSchema,
  webPageSchema,
} from '@/lib/seo/schema';
import { SITE } from '@/lib/seo/site';
import { getProjectPageLinks, getProjectPageSummaries } from '@/lib/db/content';

export const revalidate = 300;

const PATH = '/projects';
const TITLE = 'Interior Design Projects in Kolkata | Silver Storey';
const DESCRIPTION =
  'Case studies of Silver Storey interior projects in Kolkata and West Bengal: the brief, the design, the materials and the finished rooms, with free 3D design.';
/** Shown while no case study is published: it promises nothing that is not there. */
const EMPTY_DESCRIPTION =
  'Silver Storey has not published project case studies yet. See starting prices, the cost calculator and how a Kolkata interior project runs, or book a free consultation.';

// A hub with no case studies is an empty page: it stays crawlable for its
// links but out of the index and the sitemap until the first one is published.
export async function generateMetadata(): Promise<Metadata> {
  const projects = await getProjectPageSummaries();
  const hasProjects = projects.length > 0;
  return buildMetadata({
    title: TITLE,
    description: hasProjects ? DESCRIPTION : EMPTY_DESCRIPTION,
    path: PATH,
    noIndex: !hasProjects,
  });
}

const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: PATH },
];

/**
 * The hub every case study links back to. It exists even before the first
 * case study is published, because the sitemap, llms.txt and the footer all
 * point here — a hub that 404s is worse than one that says what is coming.
 */
export default async function ProjectsPage() {
  const [projects, projectPages] = await Promise.all([
    getProjectPageSummaries(),
    getProjectPageLinks(),
  ]);

  const hasProjects = projects.length > 0;
  const jsonLd = graph(
    webPageSchema({
      name: TITLE,
      description: hasProjects ? DESCRIPTION : EMPTY_DESCRIPTION,
      path: PATH,
      type: 'CollectionPage',
    }),
    breadcrumbSchema(CRUMBS),
    projects.length > 0 &&
      itemListSchema({
        name: 'Silver Storey projects and case studies',
        items: projects.map((p) => ({
          name: p.title,
          path: `/projects/${p.slug}`,
        })),
      }),
  );

  return (
    <PageShell projectPages={projectPages}>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow="Our work"
        title="Interior design projects & case studies"
        subtitle={
          hasProjects
            ? `Homes and offices designed and delivered by ${SITE.name}: what each client asked for, how the space was planned and what was built.`
            : `${SITE.name} has not published any project case studies yet.`
        }
      >
        <Breadcrumbs items={CRUMBS} />
      </PageHero>

      <section
        className="mx-auto max-w-6xl px-6 py-8"
        aria-label="Case studies"
      >
        {projects.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center">
            <p className="mb-2 text-lg font-bold text-black">
              No case studies are published yet
            </p>
            <p className="mx-auto mb-6 max-w-md text-sm text-black/60">
              Until there are, you can see what each service costs, price your
              own home with the calculator, or read how a project runs from the
              first consultation to handover.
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
              <Link
                href="/how-it-works"
                className="btn-bump inline-flex rounded-full border border-black/20 px-6 py-3 text-sm font-medium text-black"
              >
                How it works
              </Link>
            </div>
          </div>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => {
              const excerpt =
                summaryExcerpt(p.summary, 160) ||
                (p.heroSubtitle && p.heroSubtitle.length >= MIN_DESCRIPTION
                  ? p.heroSubtitle
                  : '');
              return (
                <li key={p.slug}>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="glass-panel glass-lift group flex h-full flex-col overflow-hidden rounded-2xl"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/5">
                      {p.heroImageUrl && (
                        <CmsImage
                          src={p.heroImageUrl}
                          alt={`${p.title} — interior design by Silver Storey`}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 384px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      {p.location && (
                        <span className="mb-2 text-[11px] font-semibold tracking-[0.2em] text-[#6b1a1a] uppercase">
                          {p.location}
                        </span>
                      )}
                      <h2 className="mb-2 text-lg font-bold text-black">
                        {p.title}
                      </h2>
                      {excerpt && (
                        <p className="mb-4 line-clamp-3 flex-1 text-sm text-black/60">
                          {excerpt}
                        </p>
                      )}
                      <span className="mt-auto text-sm font-medium text-black">
                        Read the case study →
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {hasProjects && (
        <section className="mx-auto max-w-4xl px-6 py-10">
          <Prose>
            <h2>What a Silver Storey case study records</h2>
            <p>
              Each project page sets out the brief, the layout and material
              decisions, the time it took to deliver and the finished rooms.
              They are written for people planning a similar home.
            </p>
            <p>
              Every project starts the same way, with a free consultation, site
              measurement, an itemised estimate and 3D visualisation of each
              room. Delivery is within {SITE.stats.deliveryDays} days of design
              sign-off, with a {SITE.warranty.termYears}-year warranty on
              modular components and workmanship.
            </p>
          </Prose>
        </section>
      )}

      <LinkGrid
        id="more-work"
        title={hasProjects ? 'More of our work' : 'Where to go next'}
        columns={4}
        items={[
          { name: 'Services and prices', path: '/services' },
          { name: 'Cost calculator', path: '/estimate' },
          { name: '3D visualisation', path: '/3d-visualisation' },
          { name: 'How it works', path: '/how-it-works' },
        ]}
      />

      <CTASection title="Plan your home with Silver Storey" />
    </PageShell>
  );
}
