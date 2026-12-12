import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell from '@/components/seo/PageShell';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQSection from '@/components/seo/FAQSection';
import CTASection from '@/components/seo/CTASection';
import LinkGrid from '@/components/seo/LinkGrid';
import PillLinks from '@/components/seo/PillLinks';
import ContentSection from '@/components/seo/ContentSection';
import PlaceIntro from '@/components/seo/PlaceIntro';
import { PageHero, FeatureList } from '@/components/seo/Prose';
import JsonLd from '@/lib/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import { isHubIndexable } from '@/lib/seo/indexing';
import {
  breadcrumbSchema,
  faqSchema,
  graph,
  itemListSchema,
  serviceSchema,
  webPageSchema,
} from '@/lib/seo/schema';
import { getProjectPageLinks } from '@/lib/db/content';
import {
  STATES,
  CITY_BY_SLUG,
  getState,
  citiesInDistrict,
  citiesInState,
  cityPath,
  statePath,
} from '@/lib/locations';
import { districtLink } from '@/lib/locations/districts/content';
import {
  HQ_CITY_SLUG,
  stateFaqs,
  stateHowWeWork,
  stateMetaDescription,
  stateMetaTitle,
  stateTitle,
} from '@/lib/locations/content';
import { neighbourhoodPath } from '@/lib/locations/neighbourhoods';
import {
  hubNeighbourhoods,
  siliguriHubNeighbourhoods,
  neighbourhoodsByZone,
  zoneAnchor,
} from '@/lib/locations/neighbourhoods/content';
import { LOCATIONS_LAST_REVIEWED, stateAnswer } from '@/lib/locations/meta';
import {
  SERVICES,
  HEADLINE_SERVICE_SLUGS,
  getService,
  serviceKolkataPath,
  serviceSiliguriPath,
} from '@/lib/services';

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return STATES.map((s) => ({ state: s.slug }));
}

type Props = { params: Promise<{ state: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: slug } = await params;
  const state = getState(slug);
  if (!state) return {};
  return buildMetadata({
    title: stateMetaTitle(state),
    description: stateMetaDescription(state),
    path: statePath(state),
    noIndex: !isHubIndexable(citiesInState(state.slug).length),
  });
}

export default async function StatePage({ params }: Props) {
  const { state: slug } = await params;
  const state = getState(slug);
  if (!state) notFound();

  const projectPages = await getProjectPageLinks();
  const cities = citiesInState(state.slug);
  const kolkata = CITY_BY_SLUG[HQ_CITY_SLUG];
  const zones = neighbourhoodsByZone(HQ_CITY_SLUG);
  const featured = hubNeighbourhoods();
  const totalNeighbourhoods = zones.reduce((n, g) => n + g.items.length, 0);
  const siliguri = CITY_BY_SLUG['siliguri'];
  const silZones = neighbourhoodsByZone('siliguri');
  const silFeatured = siliguriHubNeighbourhoods();
  const silTotal = silZones.reduce((n, g) => n + g.items.length, 0);
  const silServices = HEADLINE_SERVICE_SLUGS.map(getService).filter(
    (x): x is NonNullable<typeof x> => Boolean(x),
  );
  const faqs = stateFaqs(state);
  const path = statePath(state);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: `Interior Designers in ${state.name}`, path },
  ];

  // Every city and town other than Kolkata, grouped by district.
  const directory = state.districts
    .map((district) => ({
      district,
      link: districtLink(state.slug, district),
      places: citiesInDistrict(district).filter((c) => c.slug !== HQ_CITY_SLUG),
    }))
    .filter((g) => g.places.length > 0);

  const jsonLd = graph(
    webPageSchema({
      name: stateTitle(state),
      description: stateMetaDescription(state),
      path,
      type: 'CollectionPage',
      dateModified: LOCATIONS_LAST_REVIEWED,
    }),
    breadcrumbSchema(crumbs),
    serviceSchema({
      name: `Interior Design Services in ${state.name}`,
      description: stateMetaDescription(state),
      path,
      areaServed: [{ type: 'State', name: state.name }],
    }),
    cities.length
      ? itemListSchema({
          name: `Interior designers in ${state.name} by city and town`,
          items: cities.map((c) => ({
            name: `Interior Designers in ${c.name}`,
            path: cityPath(c),
          })),
        })
      : null,
    faqSchema(faqs),
  );

  return (
    <PageShell projectPages={projectPages}>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow={`Kolkata and ${state.name} · Head office and workshop in Tangra`}
        title={stateTitle(state)}
        subtitle={stateAnswer(state.name)}
      >
        <Breadcrumbs items={crumbs} />
      </PageHero>
      <PlaceIntro intro={state.intro} />

      {/* Kolkata flagship */}
      <section
        id="kolkata"
        className="mx-auto max-w-6xl px-6 py-10 sm:py-12"
        aria-labelledby="kolkata-title"
      >
        <div className="glass-panel rounded-xl p-6 sm:p-8">
          <h2
            id="kolkata-title"
            className="mb-3 text-2xl font-bold tracking-tight text-black sm:text-3xl"
          >
            Kolkata: where the studio is
          </h2>
          <p className="mb-6 max-w-3xl text-sm leading-relaxed text-black/70 sm:text-base">
            {kolkata?.profile?.summary ?? stateHowWeWork(state)}{' '}
            <Link
              href={cityPath(kolkata)}
              className="font-medium text-black underline underline-offset-2"
            >
              Interior designers in Kolkata
            </Link>
            .
          </p>
          <ul className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {zones.map((g) => (
              <li key={g.zone}>
                <Link
                  href={`${cityPath(kolkata)}#${zoneAnchor(g.zone)}`}
                  className="glass-panel glass-lift flex h-full items-center justify-between rounded-xl px-5 py-4 text-sm font-medium text-black"
                >
                  <span>{g.zone}</span>
                  <span className="text-xs text-black/60">
                    {g.items.length} neighbourhoods
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mb-3 text-lg font-bold text-black">
            Well-known neighbourhoods
          </h3>
          <PillLinks
            label="Well-known Kolkata neighbourhoods"
            items={featured.map((n) => ({
              name: n.name,
              path: neighbourhoodPath(n),
            }))}
          />
          <p className="mt-6 text-sm text-black/70 sm:text-base">
            All {totalNeighbourhoods} neighbourhood pages are listed by zone on
            the{' '}
            <Link
              href={cityPath(kolkata)}
              className="font-medium text-black underline underline-offset-2"
            >
              Kolkata page
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Siliguri: served from Kolkata, with its own neighbourhoods and services */}
      {siliguri && silZones.length > 0 && (
        <section
          id="siliguri"
          className="mx-auto max-w-6xl px-6 py-10 sm:py-12"
          aria-labelledby="siliguri-title"
        >
          <div className="glass-panel rounded-xl p-6 sm:p-8">
            <h2
              id="siliguri-title"
              className="mb-3 text-2xl font-bold tracking-tight text-black sm:text-3xl"
            >
              Siliguri: served from Kolkata
            </h2>
            <p className="mb-6 max-w-3xl text-sm leading-relaxed text-black/70 sm:text-base">
              The studio has no office in Siliguri. Site visits are planned in
              advance, modular units are made in the Tangra workshop and trucked
              in, and an installation team travels with them.{' '}
              <Link
                href={cityPath(siliguri)}
                className="font-medium text-black underline underline-offset-2"
              >
                Interior designers in Siliguri
              </Link>
              .
            </p>
            <ul className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {silZones.map((g) => (
                <li key={g.zone}>
                  <Link
                    href={`${cityPath(siliguri)}#${zoneAnchor(g.zone)}`}
                    className="glass-panel glass-lift flex h-full items-center justify-between rounded-xl px-5 py-4 text-sm font-medium text-black"
                  >
                    <span>{g.zone}</span>
                    <span className="text-xs text-black/60">
                      {g.items.length} neighbourhoods
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mb-3 text-lg font-bold text-black">
              Well-known neighbourhoods
            </h3>
            <PillLinks
              label="Well-known Siliguri neighbourhoods"
              items={silFeatured.map((n) => ({
                name: n.name,
                path: neighbourhoodPath(n),
              }))}
            />
            <h3 className="mt-6 mb-3 text-lg font-bold text-black">
              Services in Siliguri
            </h3>
            <PillLinks
              label="Siliguri service pages"
              items={silServices.map((x) => ({
                name: `${x.shortName} in Siliguri`,
                path: serviceSiliguriPath(x),
              }))}
            />
            <p className="mt-6 text-sm text-black/70 sm:text-base">
              All {silTotal} neighbourhood pages and all {SERVICES.length}{' '}
              service pages are listed on the{' '}
              <Link
                href={cityPath(siliguri)}
                className="font-medium text-black underline underline-offset-2"
              >
                Siliguri page
              </Link>
              .
            </p>
          </div>
        </section>
      )}

      <ContentSection
        id="considerations"
        title={`Designing homes in ${state.name}: what changes from place to place`}
      >
        <ul className="list-disc space-y-2 pl-6">
          {state.designNotes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </ContentSection>

      <ContentSection id="how-we-work" title={`How we work in ${state.name}`}>
        <p>{stateHowWeWork(state)}</p>
      </ContentSection>

      {/* Districts */}
      <section
        id="districts"
        className="mx-auto max-w-6xl px-6 py-14 sm:py-20"
        aria-labelledby="districts-title"
      >
        <h2
          id="districts-title"
          className="mb-3 text-2xl font-bold tracking-tight text-black sm:text-3xl"
        >
          Districts of {state.name}
        </h2>
        <p className="mb-8 max-w-2xl text-sm text-black/55 sm:text-base">
          All {state.districts.length} districts, each with its own page on
          housing, site conditions and how we reach it from Kolkata. Kolkata
          district is the Kolkata page above.
        </p>
        <PillLinks
          label={`Districts of ${state.name}`}
          items={state.districts.map((d) => ({
            name: d,
            path: districtLink(state.slug, d)?.path,
          }))}
        />
      </section>

      {/* Towns directory, grouped by district */}
      <section
        id="towns"
        className="mx-auto max-w-6xl px-6 py-14 sm:py-20"
        aria-labelledby="towns-title"
      >
        <h2
          id="towns-title"
          className="mb-3 text-2xl font-bold tracking-tight text-black sm:text-3xl"
        >
          Cities and towns we take up, by district
        </h2>
        <p className="mb-8 max-w-2xl text-sm text-black/55 sm:text-base">
          Every town has a page of its own: the homes found there, what the
          climate and building age mean for specification, and how a Kolkata
          studio reaches it.
        </p>
        <div className="space-y-8">
          {directory.map((g) => (
            <div key={g.district}>
              <h3 className="mb-3 text-lg font-bold text-black">
                {g.link ? (
                  <Link
                    href={g.link.path}
                    className="underline-offset-2 hover:underline"
                  >
                    {g.district}
                  </Link>
                ) : (
                  g.district
                )}
              </h3>
              <PillLinks
                label={`Towns in ${g.district}`}
                items={g.places.map((c) => ({
                  name: c.name,
                  path: cityPath(c),
                }))}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="glass-panel grid gap-8 rounded-xl p-6 sm:p-8 md:grid-cols-2">
          <FeatureList
            title="What we design"
            columns={1}
            items={SERVICES.slice(0, 8).map((s) => s.name)}
          />
          <FeatureList
            title="How a project is set up"
            columns={1}
            items={[
              'Free consultation, site measurement and itemised estimate',
              'Free 3D visualisation before execution',
              'Modular units built in our Tangra workshop',
              'Delivery in 45 days after design sign-off',
              '10-year warranty on modular components and workmanship',
              'Branded materials: Greenply, Hettich, Ebco, Asian Paints, Havells, Kohler',
            ]}
          />
        </div>
      </section>

      <LinkGrid
        id="services"
        title="Interior design services in Kolkata"
        description="Each service has a Kolkata page with the briefs and specification that are particular to Kolkata homes and offices."
        items={SERVICES.map((s) => ({
          name: `${s.shortName} in Kolkata`,
          path: serviceKolkataPath(s),
        }))}
      />

      <FAQSection
        faqs={faqs}
        title={`Interior designers in ${state.name}: FAQs`}
      />
      <CTASection title={`Planning a home or office in ${state.name}?`} />
    </PageShell>
  );
}
