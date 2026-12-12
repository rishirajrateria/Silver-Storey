import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell from '@/components/seo/PageShell';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQSection from '@/components/seo/FAQSection';
import CTASection from '@/components/seo/CTASection';
import LinkGrid from '@/components/seo/LinkGrid';
import PillLinks from '@/components/seo/PillLinks';
import PricingTable from '@/components/seo/PricingTable';
import PlaceIntro from '@/components/seo/PlaceIntro';
import ContentSection from '@/components/seo/ContentSection';
import ProcessSection from '@/components/seo/ProcessSection';
import { PageHero, FeatureList } from '@/components/seo/Prose';
import JsonLd from '@/lib/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import {
  breadcrumbSchema,
  faqSchema,
  graph,
  neighbourhoodArea,
  serviceSchema,
  webPageSchema,
} from '@/lib/seo/schema';
import { getProjectPageLinks } from '@/lib/db/content';
import { CITY_BY_SLUG, cityPath, getState, statePath } from '@/lib/locations';
import { cityPricing } from '@/lib/locations/content';
import {
  NEIGHBOURHOODS,
  getNeighbourhood,
  neighbourhoodPath,
} from '@/lib/locations/neighbourhoods';
import {
  nearbyNeighbourhoods,
  neighbourhoodMetaDescription,
  neighbourhoodMetaTitle,
  neighbourhoodPricingNote,
  neighbourhoodPricingTitle,
  neighbourhoodTitle,
} from '@/lib/locations/neighbourhoods/content';
import { serviceCityPath } from '@/lib/services';
import { articlePath } from '@/lib/blog';
import {
  guidesForNeighbourhood,
  servicesForNeighbourhood,
} from '@/lib/related';
import {
  DELIVERY_PHRASE,
  LOCATIONS_LAST_REVIEWED,
  neighbourhoodAnswer,
} from '@/lib/locations/meta';

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return NEIGHBOURHOODS.map((n) => ({
    state: CITY_BY_SLUG[n.city]?.state ?? 'west-bengal',
    city: n.city,
    area: n.slug,
  }));
}

type Props = {
  params: Promise<{ state: string; city: string; area: string }>;
};

function resolve(stateSlug: string, citySlug: string, areaSlug: string) {
  const city = CITY_BY_SLUG[citySlug];
  const n = getNeighbourhood(citySlug, areaSlug);
  if (!city || !n || city.state !== stateSlug) return null;
  const state = getState(stateSlug);
  if (!state) return null;
  return { state, city, n };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: s, city: c, area: a } = await params;
  const hit = resolve(s, c, a);
  if (!hit) return {};
  return buildMetadata({
    title: neighbourhoodMetaTitle(hit.n),
    description: neighbourhoodMetaDescription(hit.n),
    path: neighbourhoodPath(hit.n),
  });
}

export default async function NeighbourhoodPage({ params }: Props) {
  const { state: s, city: c, area: a } = await params;
  const hit = resolve(s, c, a);
  if (!hit) notFound();
  const { state, city, n } = hit;

  const projectPages = await getProjectPageLinks();
  const path = neighbourhoodPath(n);
  const title = neighbourhoodTitle(n);
  const nearby = nearbyNeighbourhoods(n);
  const guides = guidesForNeighbourhood(n);
  const services = servicesForNeighbourhood(n);
  const sibling = n.differsFrom
    ? NEIGHBOURHOODS.find((x) => x.slug === n.differsFrom?.slug)
    : undefined;

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: `Interior Designers in ${state.name}`, path: statePath(state) },
    { name: city.name, path: cityPath(city) },
    { name: n.name, path },
  ];

  const jsonLd = graph(
    webPageSchema({
      name: title,
      description: neighbourhoodMetaDescription(n),
      path,
      dateModified: LOCATIONS_LAST_REVIEWED,
    }),
    breadcrumbSchema(crumbs),
    serviceSchema({
      name: `Interior Design Services in ${n.name}, ${city.name}`,
      description: `Turnkey interior design for homes and offices in ${n.name}, ${city.name}: free 3D visualisation, an itemised estimate, our own Tangra workshop${city.slug === 'kolkata' ? '' : ' (we serve it from Kolkata)'} and ${DELIVERY_PHRASE}.`,
      path,
      areaServed: [neighbourhoodArea(n, city, state)],
    }),
    faqSchema(n.faqs),
  );

  return (
    <PageShell projectPages={projectPages}>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow={`${city.name} · ${n.zone}`}
        title={title}
        subtitle={neighbourhoodAnswer(n.name, city.name)}
      >
        <Breadcrumbs items={crumbs} />
      </PageHero>
      <PlaceIntro intro={n.summary} />

      <ContentSection id="homes" title={`Typical homes in ${n.name}`}>
        <p>{n.housingStock}</p>
        <div className="glass-panel overflow-x-auto rounded-xl">
          <table className="w-full text-left text-sm sm:text-base">
            <thead className="bg-black text-white">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Home type
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Typical size (indicative)
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  What owners usually want
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 align-top">
              {n.homes.map((h) => (
                <tr key={h.type}>
                  <th
                    scope="row"
                    className="px-4 py-3 text-left font-medium text-black"
                  >
                    {h.type}
                  </th>
                  <td className="px-4 py-3 text-black/70">{h.size}</td>
                  <td className="px-4 py-3 text-black/70">{h.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ContentSection>

      <ContentSection
        id="briefs"
        title={`Typical interior briefs in ${n.name}`}
      >
        <FeatureList
          title={`Briefs typical of ${n.name}`}
          columns={1}
          items={n.briefs}
        />
      </ContentSection>

      <ContentSection
        id="access"
        title={`Access and planning notes for ${n.name}`}
      >
        <p>{n.access}</p>
      </ContentSection>

      <ContentSection id="style" title={`Design style that suits ${n.name}`}>
        <p>{n.style}</p>
        {sibling && n.differsFrom && (
          <p>
            <strong className="font-semibold text-black">
              How this differs from{' '}
              <Link
                href={neighbourhoodPath(sibling)}
                className="underline underline-offset-2"
              >
                {sibling.name}
              </Link>
              :
            </strong>{' '}
            {n.differsFrom.text}
          </p>
        )}
      </ContentSection>

      {n.landmarks.length > 0 && (
        <ContentSection
          id="landmarks"
          title={`Landmarks in and around ${n.name}`}
        >
          <p>
            Useful reference points when you tell us where your home is or when
            we plan a site visit:
          </p>
          <PillLinks
            label={`Landmarks in ${n.name}`}
            items={n.landmarks.map((name) => ({ name }))}
          />
        </ContentSection>
      )}

      <PricingTable
        title={neighbourhoodPricingTitle(n)}
        rows={cityPricing()}
        note={neighbourhoodPricingNote(n)}
        compact
      />

      <ProcessSection title={`How a ${n.name} project runs`} compact />

      <LinkGrid
        id="services"
        title={`Services that suit ${n.name} homes`}
        description={`Chosen from the briefs and home types on this page. Each has a ${city.name} page.`}
        columns={3}
        items={services.map((svc) => ({
          name: `${svc.shortName} in ${city.name}`,
          path: serviceCityPath(svc, n.city),
        }))}
      />

      <FAQSection faqs={n.faqs} title={`Interior design in ${n.name} — FAQs`} />
      <CTASection
        title={`Planning a home in ${n.name}?`}
        subtitle={`Tell us about your flat or house in ${n.name}. We will measure, estimate and visualise it in 3D before you commit to anything.`}
      />

      <LinkGrid
        id="guides"
        title={`Guides worth reading before a ${n.name} project`}
        columns={3}
        items={guides.map((a) => ({
          name: a.title,
          path: articlePath(a.slug),
        }))}
      />

      {nearby.length > 0 && (
        <LinkGrid
          id="nearby"
          title={`Neighbourhoods near ${n.name}`}
          columns={3}
          items={nearby.map((x) => ({
            name: `Interior Designers in ${x.name}`,
            path: neighbourhoodPath(x),
          }))}
        />
      )}
      <div className="mx-auto max-w-6xl px-6 pb-16 text-sm text-black/50">
        <Link
          href={`${cityPath(city)}#neighbourhoods`}
          className="underline-offset-2 hover:underline"
        >
          ← All {city.name} neighbourhoods
        </Link>
      </div>
    </PageShell>
  );
}
