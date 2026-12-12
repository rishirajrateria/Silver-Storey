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
import { PageHero, FeatureList } from '@/components/seo/Prose';
import JsonLd from '@/lib/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import {
  breadcrumbSchema,
  faqSchema,
  graph,
  serviceSchema,
  webPageSchema,
} from '@/lib/seo/schema';
import { getProjectPageLinks } from '@/lib/db/content';
import { articlesForService } from '@/lib/related';
import { articlePath } from '@/lib/blog';
import {
  SERVICES,
  SERVICE_CITY_SLUG,
  getService,
  servicePath,
  serviceKolkataPath,
} from '@/lib/services';
import { KOLKATA_SERVICE_BY_SLUG } from '@/lib/services/kolkata';
import {
  kolkataServiceFaqs,
  priceRangeLabel,
  startingPriceLabel,
} from '@/lib/services/kolkata-page';
import { CITY_BY_SLUG, cityPath, getState, statePath } from '@/lib/locations';
import { lowerName } from '@/lib/locations/content';
import { cityAreaServed } from '@/lib/locations/schema';
import {
  NEIGHBOURHOOD_BY_SLUG,
  neighbourhoodPath,
} from '@/lib/locations/neighbourhoods';

export const revalidate = 3600;
export const dynamicParams = false;

/** Service pages exist for Kolkata only, for every service. */
export function generateStaticParams() {
  return SERVICES.map((s) => ({ service: s.slug, city: SERVICE_CITY_SLUG }));
}

type Props = { params: Promise<{ service: string; city: string }> };

function resolve(serviceSlug: string, citySlug: string) {
  if (citySlug !== SERVICE_CITY_SLUG) return null;
  const service = getService(serviceSlug);
  const content = KOLKATA_SERVICE_BY_SLUG[serviceSlug];
  const city = CITY_BY_SLUG[citySlug];
  const state = city ? getState(city.state) : undefined;
  if (!service || !content || !city || !state) return null;
  return { service, content, city, state };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service: s, city: c } = await params;
  const r = resolve(s, c);
  if (!r) return {};
  return buildMetadata({
    title: `${r.service.shortName} in Kolkata | Silver Storey`,
    // The page's own summary, never a swapped template.
    description: r.content.summary,
    path: serviceKolkataPath(r.service),
  });
}

export default async function ServiceKolkataPage({ params }: Props) {
  const { service: s, city: c } = await params;
  const r = resolve(s, c);
  if (!r) notFound();
  const { service, content, city, state } = r;

  const projectPages = await getProjectPageLinks();
  const path = serviceKolkataPath(service);
  const short = lowerName(service.shortName);
  const faqs = kolkataServiceFaqs(service, content);
  const guides = articlesForService(service, 3);
  const hoods = content.neighbourhoods
    .map((slug) => NEIGHBOURHOOD_BY_SLUG[slug])
    .filter((n): n is NonNullable<typeof n> => Boolean(n));
  const related = service.related
    .map(getService)
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const others = SERVICES.filter(
    (x) => x.slug !== service.slug && !related.some((r2) => r2.slug === x.slug),
  );
  const from = startingPriceLabel(service);
  const range = priceRangeLabel(service);

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.name, path: servicePath(service) },
    { name: 'Kolkata', path },
  ];

  const serviceNode = serviceSchema({
    name: `${service.name} in Kolkata`,
    description: content.summary,
    path,
    serviceType: service.name,
    areaServed: [],
    startingPriceINR:
      service.category === 'commercial' ? undefined : service.startingPriceINR,
  });

  const jsonLd = graph(
    webPageSchema({
      name: `${service.name} in Kolkata`,
      description: content.summary,
      path,
    }),
    breadcrumbSchema(crumbs),
    { ...serviceNode, areaServed: [cityAreaServed(city, state)] },
    faqSchema(faqs),
  );

  return (
    <PageShell projectPages={projectPages}>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow={`${service.name} · Kolkata, ${state.name}`}
        title={`${service.shortName} in Kolkata`}
        subtitle={content.summary}
      >
        <Breadcrumbs items={crumbs} />
      </PageHero>

      <ContentSection
        id="why-kolkata"
        title={`What shapes ${short} in Kolkata`}
      >
        <p>{content.whyKolkata}</p>
      </ContentSection>

      <ContentSection id="briefs" title={`Typical ${short} briefs in Kolkata`}>
        <FeatureList
          title="What Kolkata clients commonly ask for"
          columns={1}
          items={content.briefs}
        />
      </ContentSection>

      <ContentSection
        id="specification"
        title={`What we specify for Kolkata conditions`}
      >
        <p>{content.specification}</p>
      </ContentSection>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="glass-panel grid gap-8 rounded-xl p-6 sm:p-8 md:grid-cols-2">
          <FeatureList
            title="What’s included"
            columns={1}
            items={service.includes}
          />
          <FeatureList
            title="Materials and brands"
            columns={1}
            items={service.materials}
          />
        </div>
      </section>

      <section
        id="cost"
        className="mx-auto max-w-4xl px-6 py-10"
        aria-labelledby="cost-title"
      >
        <h2
          id="cost-title"
          className="mb-3 text-2xl font-bold tracking-tight text-black sm:text-3xl"
        >
          What {short} costs in Kolkata
        </h2>
        <div className="glass-panel rounded-xl p-6 sm:p-8">
          {range ? (
            <p className="text-3xl font-bold text-[#6b1a1a]">{range}</p>
          ) : null}
          {from && (
            <p className="mt-1 text-sm text-black/60 sm:text-base">
              Starting from {from}.{' '}
              {service.priceNote ??
                'Indicative range; every quote is itemised.'}
            </p>
          )}
          <p className="mt-3 text-sm text-black/60 sm:text-base">
            Kolkata baseline: we do not keep a separate price list for any
            neighbourhood. Your quote is itemised for the actual building.
          </p>
          <p className="mt-3 text-sm text-black/70 sm:text-base">
            {content.costDrivers}
          </p>
        </div>
      </section>

      <ContentSection id="where" title={`Where in Kolkata`}>
        <p>{content.where}</p>
        {hoods.length > 0 && (
          <PillLinks
            label="Neighbourhood pages"
            items={hoods.map((n) => ({
              name: n.name,
              path: neighbourhoodPath(n),
            }))}
          />
        )}
      </ContentSection>

      <FAQSection faqs={faqs} title={`${service.shortName} in Kolkata: FAQs`} />
      <CTASection title={`Get a free 3D design for your Kolkata ${short}`} />

      {guides.length > 0 && (
        <LinkGrid
          id="guides"
          title="Guides and advice"
          columns={3}
          items={guides.map((a) => ({
            name: a.title,
            path: articlePath(a.slug),
          }))}
        />
      )}

      {related.length > 0 && (
        <LinkGrid
          id="related"
          title="Related services in Kolkata"
          columns={3}
          items={related.map((x) => ({
            name: `${x.shortName} in Kolkata`,
            path: serviceKolkataPath(x),
          }))}
        />
      )}
      <LinkGrid
        id="other-services"
        title="More services in Kolkata"
        columns={3}
        items={others.map((x) => ({
          name: `${x.shortName} in Kolkata`,
          path: serviceKolkataPath(x),
        }))}
      />
      <div className="mx-auto max-w-6xl space-x-2 px-6 pb-16 text-sm text-black/50">
        <Link
          href={servicePath(service)}
          className="underline-offset-2 hover:underline"
        >
          About {short} in general
        </Link>
        <span aria-hidden>·</span>
        <Link
          href={cityPath(city)}
          className="underline-offset-2 hover:underline"
        >
          Interior designers in Kolkata
        </Link>
        <span aria-hidden>·</span>
        <Link
          href={statePath(state)}
          className="underline-offset-2 hover:underline"
        >
          Interior designers in {state.name}
        </Link>
      </div>
    </PageShell>
  );
}
