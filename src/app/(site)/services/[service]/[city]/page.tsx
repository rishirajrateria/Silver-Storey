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
  SERVICE_CITY_SLUGS,
  getService,
  isServiceCity,
  servicePath,
  serviceCityPath,
} from '@/lib/services';
import { serviceCityContent } from '@/lib/services/city-content';
import {
  kolkataLead,
  priceRangeLabel,
  serviceCityFaqs,
  serviceCityHeading,
  serviceCityHeroFacts,
  serviceCityMetaDescription,
  serviceCityMetaTitle,
  startingPriceLabel,
} from '@/lib/services/kolkata-page';
import { SITE } from '@/lib/seo/site';
import { CITY_BY_SLUG, cityPath, getState, statePath } from '@/lib/locations';
import { lowerName } from '@/lib/locations/content';
import { cityAreaServed } from '@/lib/locations/schema';
import {
  NEIGHBOURHOOD_BY_SLUG,
  neighbourhoodPath,
} from '@/lib/locations/neighbourhoods';

export const revalidate = 3600;
export const dynamicParams = false;

/** Every service has a page for each city in SERVICE_CITY_SLUGS: Kolkata and Siliguri. */
export function generateStaticParams() {
  return SERVICE_CITY_SLUGS.flatMap((city) =>
    SERVICES.map((s) => ({ service: s.slug, city })),
  );
}

type Props = { params: Promise<{ service: string; city: string }> };

function resolve(serviceSlug: string, citySlug: string) {
  if (!isServiceCity(citySlug)) return null;
  const service = getService(serviceSlug);
  const content = serviceCityContent(citySlug, serviceSlug);
  const city = CITY_BY_SLUG[citySlug];
  const state = city ? getState(city.state) : undefined;
  if (!service || !content || !city || !state) return null;
  return { service, content, city, state, citySlug };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service: s, city: c } = await params;
  const r = resolve(s, c);
  if (!r) return {};
  return buildMetadata({
    title: serviceCityMetaTitle(r.service, r.citySlug),
    description: serviceCityMetaDescription(r.service, r.citySlug),
    path: serviceCityPath(r.service, r.citySlug),
  });
}

export default async function ServiceCityPage({ params }: Props) {
  const { service: s, city: c } = await params;
  const r = resolve(s, c);
  if (!r) notFound();
  const { service, content, city, state, citySlug } = r;
  const cityName = city.name;
  const isSiliguri = citySlug === 'siliguri';

  const projectPages = await getProjectPageLinks();
  const path = serviceCityPath(service, citySlug);
  const short = lowerName(kolkataLead(service));
  const faqs = serviceCityFaqs(service, content);
  const guides = articlesForService(service, 4, citySlug);
  const hoods = content.neighbourhoods
    .map((slug) => NEIGHBOURHOOD_BY_SLUG[slug])
    .filter(
      (n): n is NonNullable<typeof n> => Boolean(n) && n.city === citySlug,
    );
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
    { name: cityName, path },
  ];

  const heading = serviceCityHeading(service, citySlug);
  const metaDescription = serviceCityMetaDescription(service, citySlug);
  const serviceNode = serviceSchema({
    name: heading,
    description: metaDescription,
    path,
    serviceType: service.name,
    areaServed: [],
    // Siliguri has no price of its own, so its schema states no price.
    startingPriceINR:
      isSiliguri || service.category === 'commercial'
        ? undefined
        : service.startingPriceINR,
  });

  const jsonLd = graph(
    webPageSchema({
      name: heading,
      description: metaDescription,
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
        eyebrow={serviceCityHeroFacts(service, citySlug)}
        title={heading}
        subtitle={content.summary}
      >
        <Breadcrumbs items={crumbs} />
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/estimate"
            className="btn-bump flex items-center justify-center rounded-full bg-black px-8 py-3.5 text-sm font-medium text-white"
          >
            Get a free estimate
          </Link>
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-bump flex items-center justify-center rounded-full border border-black/70 px-8 py-3.5 text-sm font-medium text-black"
          >
            WhatsApp us
          </a>
        </div>
      </PageHero>

      <ContentSection
        id={`why-${citySlug}`}
        title={`What is different about ${cityName} homes?`}
      >
        <p>{content.whyKolkata}</p>
      </ContentSection>

      <ContentSection
        id="briefs"
        title={`What do ${cityName} clients ask for?`}
      >
        <FeatureList
          title="Typical briefs"
          columns={1}
          items={content.briefs}
        />
      </ContentSection>

      <ContentSection
        id="specification"
        title={`What do we specify for ${cityName}’s climate and buildings?`}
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
          How much does {short} cost in {cityName}?
        </h2>
        <div className="glass-panel rounded-xl p-6 sm:p-8">
          {range ? (
            <p className="text-3xl font-bold text-[#6b1a1a]">{range}</p>
          ) : null}
          {from && (
            <p className="mt-1 text-sm text-black/60 sm:text-base">
              Starting from {from}
              {isSiliguri ? ' (Kolkata baseline)' : ''}.{' '}
              {service.priceNote ??
                'Indicative range; every quote is itemised.'}
            </p>
          )}
          {isSiliguri && (
            <p className="mt-3 text-sm text-black/70 sm:text-base">
              These figures are the Kolkata baseline: we keep no separate
              Siliguri price list. Your quote is itemised for the actual
              building, and transport from Kolkata and site access are itemised
              in it.
            </p>
          )}
          <p className="mt-3 text-sm text-black/70 sm:text-base">
            {content.costDrivers}
          </p>
        </div>
      </section>

      <ContentSection id="where" title={`Where in ${cityName}`}>
        <p>{content.where}</p>
        {isSiliguri && (
          <p>
            We serve Siliguri from Kolkata and have no office or showroom there.
            Site visits are planned in advance, modular units are made in our
            Tangra workshop and trucked in, and an installation team travels
            with them.
          </p>
        )}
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

      <FAQSection faqs={faqs} title={`${heading}: FAQs`} />
      <CTASection title={`Get a free 3D design for ${short} in ${cityName}`} />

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
          title={`Related services in ${cityName}`}
          columns={3}
          items={related.map((x) => ({
            name: `${x.shortName} in ${cityName}`,
            path: serviceCityPath(x, citySlug),
          }))}
        />
      )}
      <LinkGrid
        id="other-services"
        title={`More services in ${cityName}`}
        columns={3}
        items={others.map((x) => ({
          name: `${x.shortName} in ${cityName}`,
          path: serviceCityPath(x, citySlug),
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
          Interior designers in {cityName}
        </Link>
        <span aria-hidden>·</span>
        <Link
          href={serviceCityPath(service, isSiliguri ? 'kolkata' : 'siliguri')}
          className="underline-offset-2 hover:underline"
        >
          {short} in {isSiliguri ? 'Kolkata' : 'Siliguri'}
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
