import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell from '@/components/seo/PageShell';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQSection from '@/components/seo/FAQSection';
import CTASection from '@/components/seo/CTASection';
import LinkGrid from '@/components/seo/LinkGrid';
import ContentSection from '@/components/seo/ContentSection';
import PillLinks from '@/components/seo/PillLinks';
import PlaceIntro from '@/components/seo/PlaceIntro';
import { PageHero, FeatureList } from '@/components/seo/Prose';
import JsonLd from '@/lib/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import {
  breadcrumbSchema,
  districtArea,
  faqSchema,
  graph,
  serviceSchema,
  webPageSchema,
} from '@/lib/seo/schema';
import { getProjectPageLinks } from '@/lib/db/content';
import { CITY_BY_SLUG, cityPath, getState, statePath } from '@/lib/locations';
import {
  DISTRICTS,
  getDistrict,
  districtPath,
} from '@/lib/locations/districts';
import {
  DISTRICT_STATE_SLUG,
  districtMetaDescription,
  districtMetaTitle,
  districtTitle,
  nearbyCityEntries,
  placesInDistrict,
} from '@/lib/locations/districts/content';
import { HQ_CITY_SLUG } from '@/lib/locations/content';
import {
  DELIVERY_PHRASE,
  LOCATIONS_LAST_REVIEWED,
  districtAnswer,
} from '@/lib/locations/meta';
import { guidesForPlaceText } from '@/lib/related';
import { articlePath } from '@/lib/blog';
import {
  HEADLINE_SERVICE_SLUGS,
  SERVICES,
  serviceKolkataPath,
} from '@/lib/services';

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return DISTRICTS.map((d) => ({
    state: DISTRICT_STATE_SLUG,
    district: d.slug,
  }));
}

type Props = { params: Promise<{ state: string; district: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: s, district: slug } = await params;
  const d = s === DISTRICT_STATE_SLUG ? getDistrict(slug) : undefined;
  if (!d) return {};
  return buildMetadata({
    title: districtMetaTitle(d),
    description: districtMetaDescription(d),
    path: districtPath(d),
  });
}

export default async function DistrictPage({ params }: Props) {
  const { state: s, district: slug } = await params;
  const state = s === DISTRICT_STATE_SLUG ? getState(s) : undefined;
  const d = state ? getDistrict(slug) : undefined;
  if (!state || !d) notFound();

  const projectPages = await getProjectPageLinks();
  const path = districtPath(d);
  const title = districtTitle(d);
  const cities = nearbyCityEntries(d);
  const places = placesInDistrict(d);
  const nearbyOnly = cities.filter(
    (c) => !places.some((p) => p.slug === c.slug),
  );
  const kolkata = CITY_BY_SLUG[HQ_CITY_SLUG];
  const placeNames = new Set(places.map((p) => p.name.toLowerCase()));
  // Towns without a page of their own: a plain sentence, not a second list.
  const otherTowns = [d.headquarters, ...d.towns].filter(
    (t, i, all) => !placeNames.has(t.toLowerCase()) && all.indexOf(t) === i,
  );
  const guides = guidesForPlaceText(
    [d.housing, d.conditions, ...d.briefs].join(' '),
    { limit: 2 },
  );
  const headlineServices = SERVICES.filter((s) =>
    HEADLINE_SERVICE_SLUGS.includes(s.slug),
  );

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: `Interior Designers in ${state.name}`, path: statePath(state) },
    { name: `${d.name} district`, path },
  ];

  const jsonLd = graph(
    webPageSchema({
      name: title,
      description: districtMetaDescription(d),
      path,
      dateModified: LOCATIONS_LAST_REVIEWED,
    }),
    breadcrumbSchema(crumbs),
    serviceSchema({
      name: `Interior Design Services in ${d.name} District`,
      description: `Turnkey interior design for homes and offices in ${d.name} district, from our Kolkata workshop: free 3D visualisation, an itemised estimate and ${DELIVERY_PHRASE}.`,
      path,
      areaServed: [districtArea(d, state)],
    }),
    faqSchema(d.faqs),
  );

  return (
    <PageShell projectPages={projectPages}>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow={`${state.name} · District headquarters: ${d.headquarters}`}
        title={title}
        subtitle={districtAnswer(d.name)}
      >
        <Breadcrumbs items={crumbs} />
      </PageHero>
      <PlaceIntro intro={d.summary} />

      <ContentSection id="housing" title={`Homes in ${d.name} district`}>
        <p>{d.housing}</p>
      </ContentSection>

      <ContentSection
        id="conditions"
        title={`Site conditions in ${d.name} and what we specify`}
      >
        <p>{d.conditions}</p>
      </ContentSection>

      <ContentSection
        id="logistics"
        title={`How we serve ${d.name} from Kolkata`}
      >
        <p>{d.logistics}</p>
        {kolkata && (
          <p>
            The head office and workshop are in Tangra, Kolkata.{' '}
            <Link
              href={cityPath(kolkata)}
              className="underline underline-offset-2"
            >
              Read how projects run from our Kolkata studio
            </Link>
            .
          </p>
        )}
      </ContentSection>

      <ContentSection id="briefs" title={`Typical briefs in ${d.name}`}>
        <FeatureList
          title="What homeowners here commonly ask us for"
          columns={1}
          items={d.briefs}
        />
      </ContentSection>

      <ContentSection id="style" title={`Design style that suits ${d.name}`}>
        <p>{d.style}</p>
      </ContentSection>

      <ContentSection id="places" title={`Towns in ${d.name}`}>
        {places.length > 0 && (
          <>
            <p>
              These places in {d.name} district have a page of their own, with
              the homes, site conditions and logistics particular to each.
            </p>
            <PillLinks
              label={`Towns and cities in ${d.name}`}
              items={places.map((c) => ({ name: c.name, path: cityPath(c) }))}
            />
          </>
        )}
        {otherTowns.length > 0 && (
          <p>
            We also take up projects in {otherTowns.join(', ')}; ask us about
            your town if it is not linked above.
          </p>
        )}
        {d.landmarks.length > 0 && (
          <p>Well-known places in the district: {d.landmarks.join(', ')}.</p>
        )}
      </ContentSection>

      <LinkGrid
        id="services"
        title={`Services we take up in ${d.name}`}
        description="Each service has a Kolkata page with the briefs and specification; the same studio and workshop serve this district."
        columns={3}
        items={[
          ...headlineServices.map((s) => ({
            name: `${s.shortName} in Kolkata`,
            path: serviceKolkataPath(s),
          })),
          {
            name: 'Pricing structure and payment terms',
            path: '/pricing-structure',
          },
          ...guides.map((a) => ({ name: a.title, path: articlePath(a.slug) })),
        ]}
      />

      <FAQSection faqs={d.faqs} title={`Interior design in ${d.name} — FAQs`} />
      <CTASection
        title={`Planning a home in ${d.name} district?`}
        subtitle={`Tell us about your home in ${d.name}. We will measure, estimate and visualise it in 3D before you commit to anything.`}
      />

      {nearbyOnly.length > 0 && (
        <LinkGrid
          id="nearby-cities"
          title="Nearby cities and towns"
          description={`Pages for places just outside ${d.name} district.`}
          columns={3}
          items={nearbyOnly.map((c) => ({
            name: `Interior Designers in ${c.name}`,
            path: cityPath(c),
          }))}
        />
      )}
      <div className="mx-auto max-w-6xl px-6 pb-16 text-sm text-black/50">
        <Link
          href={`${statePath(state)}#districts`}
          className="underline-offset-2 hover:underline"
        >
          ← All districts of {state.name}
        </Link>
      </div>
    </PageShell>
  );
}
