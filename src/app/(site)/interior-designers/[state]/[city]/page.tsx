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
import ContentSection from '@/components/seo/ContentSection';
import ProcessSection from '@/components/seo/ProcessSection';
import { PageHero, FeatureList } from '@/components/seo/Prose';
import JsonLd from '@/lib/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import {
  breadcrumbSchema,
  cityArea,
  faqSchema,
  graph,
  howToSchema,
  itemListSchema,
  localBusinessSchema,
  serviceSchema,
  webPageSchema,
} from '@/lib/seo/schema';
import { SITE } from '@/lib/seo/site';
import { PROCESS_STEPS } from '@/lib/seo/process';
import { getProjectPageLinks } from '@/lib/db/content';
import { articlesForCity } from '@/lib/related';
import { articlePath } from '@/lib/blog';
import {
  CITIES,
  getCityInState,
  cityPath,
  statePath,
  nearbyCities,
} from '@/lib/locations';
import {
  HQ_CITY_SLUG,
  cityHeroSubtitle,
  cityMetaDescription,
  cityMetaTitle,
  cityPricing,
  cityPricingNote,
  cityTitle,
  openingHoursLabel,
  studioMapUrl,
} from '@/lib/locations/content';
import { cityAreaServed } from '@/lib/locations/schema';
import { getDistrictByName, districtPath } from '@/lib/locations/districts';
import {
  HEADLINE_SERVICE_SLUGS,
  SERVICES,
  servicePath,
  serviceKolkataPath,
} from '@/lib/services';
import { neighbourhoodPath } from '@/lib/locations/neighbourhoods';
import { neighbourhoodsByZone } from '@/lib/locations/neighbourhoods/content';

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return CITIES.map((c) => ({ state: c.state, city: c.slug }));
}

type Props = { params: Promise<{ state: string; city: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: s, city: c } = await params;
  const match = getCityInState(s, c);
  if (!match) return {};
  const { city } = match;
  return buildMetadata({
    title: cityMetaTitle(city),
    description: cityMetaDescription(city),
    path: cityPath(city),
  });
}

export default async function CityPage({ params }: Props) {
  const { state: s, city: c } = await params;
  const match = getCityInState(s, c);
  if (!match) notFound();
  const { state, city } = match;
  const profile = city.profile;

  const projectPages = await getProjectPageLinks();
  const path = cityPath(city);
  const isHQ = city.slug === HQ_CITY_SLUG;
  const nearby = nearbyCities(city, 6);
  const guides = articlesForCity(city);
  const zones = isHQ ? neighbourhoodsByZone(city.slug) : [];
  const district = city.district ? getDistrictByName(city.district) : undefined;
  const faqs = profile?.faqs ?? [];
  const subtitle = cityHeroSubtitle(city);

  const crumbs = [
    { name: 'Home', path: '/' },
    {
      name: `Interior Designers in ${state.name}`,
      path: statePath(state),
    },
    ...(district
      ? [{ name: `${district.name} district`, path: districtPath(district) }]
      : []),
    { name: city.name, path },
  ];

  const service = serviceSchema({
    name: `Interior Design Services in ${city.name}`,
    description: subtitle,
    path,
    areaServed: [],
  });

  const jsonLd = graph(
    webPageSchema({
      name: cityTitle(city),
      description: cityMetaDescription(city),
      path,
    }),
    breadcrumbSchema(crumbs),
    // The head office is a real place only on its own city's page.
    isHQ &&
      localBusinessSchema({
        areaServed: [
          cityArea(city, state),
          ...nearby.map((n) => cityArea(n, state)),
          { type: 'State', name: state.name },
        ],
      }),
    { ...service, areaServed: [cityAreaServed(city, state)] },
    howToSchema({
      name: `How to get your ${city.name} home designed by Silver Storey`,
      description:
        'Our six-step process from free consultation to handover in 45 days.',
      steps: PROCESS_STEPS,
      totalTime: 'P45D',
    }),
    zones.length > 0 &&
      itemListSchema({
        name: `Interior designers in ${city.name} by neighbourhood`,
        items: zones.flatMap((g) =>
          g.items.map((n) => ({
            name: `Interior Designers in ${n.name}, ${city.name}`,
            path: neighbourhoodPath(n),
          })),
        ),
      }),
    faqs.length > 0 && faqSchema(faqs),
  );

  return (
    <PageShell projectPages={projectPages}>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow={`Interior designers · ${state.name}${city.district && city.district !== city.name ? ` · ${city.district} district` : ''}`}
        title={cityTitle(city)}
        subtitle={subtitle}
      >
        <Breadcrumbs items={crumbs} />
      </PageHero>

      {/* Localities: Kolkata links to every neighbourhood page, by zone. */}
      {isHQ && zones.length > 0 ? (
        <ContentSection
          id="neighbourhoods"
          title={`Kolkata neighbourhoods we take up`}
          width="max-w-6xl"
        >
          <p>
            Each neighbourhood has its own page covering the homes found there,
            access and planning notes, and the questions residents ask.
          </p>
          <div className="space-y-6">
            {zones.map((g) => (
              <div key={g.zone}>
                <h3 className="mb-3 text-lg font-bold text-black">{g.zone}</h3>
                <PillLinks
                  label={g.zone}
                  items={g.items.map((n) => ({
                    name: n.name,
                    path: neighbourhoodPath(n),
                  }))}
                />
              </div>
            ))}
          </div>
        </ContentSection>
      ) : (
        profile && (
          <ContentSection
            id="localities"
            title={`Areas of ${city.name} we take up`}
          >
            <p>
              We take up projects in {city.name}, including these parts of the
              town:
            </p>
            <PillLinks
              label={`Localities in ${city.name}`}
              items={profile.localities.map((name) => ({ name }))}
            />
          </ContentSection>
        )
      )}

      {profile && (
        <>
          <ContentSection id="housing" title={`Homes in ${city.name}`}>
            <p>{profile.housing}</p>
          </ContentSection>

          <ContentSection
            id="conditions"
            title={`What we specify in ${city.name}`}
          >
            <p>{profile.conditions}</p>
          </ContentSection>

          <ContentSection
            id="how-we-work"
            title={
              isHQ
                ? 'How projects run from Tangra'
                : `How we work in ${city.name}`
            }
          >
            <p>{profile.logistics}</p>
          </ContentSection>
        </>
      )}

      {isHQ && (
        <section
          id="studio"
          className="mx-auto max-w-6xl px-6 py-10"
          aria-labelledby="studio-title"
        >
          <h2
            id="studio-title"
            className="mb-3 text-2xl font-bold tracking-tight text-black sm:text-3xl"
          >
            Our Kolkata studio
          </h2>
          <p className="mb-8 max-w-2xl text-sm text-black/55 sm:text-base">
            Head office, design studio and manufacturing workshop. Visit by
            appointment to see finishes, hardware and sample units in person.
          </p>
          <div className="glass-panel grid gap-8 rounded-xl p-6 sm:p-8 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-lg font-bold text-black">Address</h3>
              <address className="text-sm leading-relaxed text-black/70 not-italic sm:text-base">
                {SITE.name}
                <br />
                {SITE.address.street}
                <br />
                {SITE.address.city} {SITE.address.postalCode},{' '}
                {SITE.address.region}
              </address>
              <p className="mt-3 text-sm text-black/70 sm:text-base">
                Open {openingHoursLabel()}
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-black">
                <li>
                  <a
                    href={studioMapUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-2 hover:underline"
                  >
                    Open in Google Maps
                  </a>
                </li>
                {SITE.googleBusinessProfile && (
                  <li>
                    <a
                      href={SITE.googleBusinessProfile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-2 hover:underline"
                    >
                      Google reviews
                    </a>
                  </li>
                )}
              </ul>
            </div>
            <div>
              <h3 className="mb-3 text-lg font-bold text-black">Contact</h3>
              <ul className="space-y-2 text-sm text-black/70 sm:text-base">
                <li>
                  Call{' '}
                  <a
                    href={`tel:${SITE.phoneE164}`}
                    className="font-medium text-black underline-offset-2 hover:underline"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-black underline-offset-2 hover:underline"
                  >
                    WhatsApp us
                  </a>
                </li>
                <li>
                  Email{' '}
                  <a
                    href={`mailto:${SITE.email}`}
                    className="font-medium text-black underline-offset-2 hover:underline"
                  >
                    {SITE.email}
                  </a>
                </li>
              </ul>
              <h3 className="mt-6 mb-3 text-lg font-bold text-black">
                See the work
              </h3>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-black">
                <li>
                  <Link
                    href="/projects"
                    className="underline-offset-2 hover:underline"
                  >
                    Completed projects
                  </Link>
                </li>
                <li>
                  <Link
                    href="/gallery"
                    className="underline-offset-2 hover:underline"
                  >
                    Room gallery
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {profile && (
        <>
          <ContentSection id="briefs" title={`Typical briefs in ${city.name}`}>
            <FeatureList
              title="What homeowners here commonly ask us for"
              columns={1}
              items={profile.briefs}
            />
          </ContentSection>

          <ContentSection
            id="style"
            title={`Design style that suits ${city.name}`}
          >
            <p>{profile.style}</p>
          </ContentSection>

          {profile.landmarks.length > 0 && (
            <ContentSection
              id="landmarks"
              title={`Landmarks in and around ${city.name}`}
            >
              <p>
                Useful reference points when you tell us where your home is or
                when we plan a site visit:
              </p>
              <PillLinks
                label={`Landmarks in ${city.name}`}
                items={profile.landmarks.map((name) => ({ name }))}
              />
            </ContentSection>
          )}
        </>
      )}

      <PricingTable
        title={
          isHQ
            ? 'Interior design cost in Kolkata'
            : `Interior design cost for ${city.name} homes`
        }
        rows={cityPricing()}
        note={cityPricingNote(city)}
        compact={!isHQ}
      />

      {/* Services: Kolkata has its own page for each; elsewhere the general service page. */}
      <section
        id="services"
        className="mx-auto max-w-6xl px-6 py-14 sm:py-20"
        aria-labelledby="svc-title"
      >
        <h2
          id="svc-title"
          className="mb-3 text-2xl font-bold tracking-tight text-black sm:text-3xl"
        >
          Interior design services{isHQ ? ' in Kolkata' : ` for ${city.name}`}
        </h2>
        <p className="mb-8 max-w-2xl text-sm text-black/55 sm:text-base">
          {isHQ
            ? 'Each service has a Kolkata page with the briefs, specification and questions that are particular to Kolkata homes and offices.'
            : 'Headline services, each with its own page; the full list is on the services page.'}
        </p>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(isHQ
            ? SERVICES
            : SERVICES.filter((svc) =>
                HEADLINE_SERVICE_SLUGS.includes(svc.slug),
              )
          ).map((svc) => (
            <li key={svc.slug}>
              <Link
                href={isHQ ? serviceKolkataPath(svc) : servicePath(svc)}
                className="glass-panel glass-lift flex h-full flex-col rounded-xl px-5 py-4"
              >
                <span className="text-sm font-semibold text-black">
                  {isHQ ? `${svc.shortName} in Kolkata` : svc.name}
                </span>
                {isHQ && (
                  <span className="mt-1 line-clamp-2 text-xs text-black/50">
                    {svc.description}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ProcessSection
        title={`How to get your ${city.name} home designed by Silver Storey`}
        compact={!isHQ}
      />

      {faqs.length > 0 && (
        <FAQSection
          faqs={faqs}
          title={`Interior designers in ${city.name}: FAQs`}
        />
      )}
      <CTASection title={`Planning a home in ${city.name}?`} />

      {guides.length > 0 && (
        <LinkGrid
          id="guides"
          title={`Guides for ${city.name}`}
          description="Reading from our blog that speaks to this place: costs, materials and how to choose a designer."
          columns={3}
          items={guides.map((a) => ({
            name: a.title,
            path: articlePath(a.slug),
          }))}
        />
      )}

      {nearby.length > 0 && (
        <LinkGrid
          id="nearby"
          title={`Interior designers near ${city.name}`}
          columns={3}
          items={nearby.map((n) => ({
            name: `Interior Designers in ${n.name}`,
            path: cityPath(n),
          }))}
        />
      )}
      <div className="mx-auto max-w-6xl space-x-2 px-6 pb-16 text-sm text-black/50">
        {district && (
          <>
            <Link
              href={districtPath(district)}
              className="underline-offset-2 hover:underline"
            >
              More about {district.name} district
            </Link>
            <span aria-hidden>·</span>
          </>
        )}
        <Link
          href={statePath(state)}
          className="underline-offset-2 hover:underline"
        >
          All interior designers in {state.name}
        </Link>
      </div>
    </PageShell>
  );
}
