import React from 'react';
import Link from 'next/link';
import { SITE } from '@/lib/seo/site';
import SocialLinks from '@/components/SocialLinks';
import { SERVICES, servicePath, serviceSiliguriPath } from '@/lib/services';
import { CITIES, cityPath } from '@/lib/locations';
import { DISTRICT_PLAN } from '@/lib/locations/districts/plan';
import { NEIGHBOURHOOD_PLAN } from '@/lib/locations/neighbourhoods/plan';
import { BLOG_CATEGORIES, categoryPath } from '@/lib/blog/categories';
import type { CategoryCard } from '@/lib/db/content';

// The client tracker is deliberately absent: clients get its link by email,
// and it is kept out of the index, so a public link would only invite
// strangers to a login form.
const COMPANY_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  { label: 'How it Works', href: '/how-it-works' },
  { label: 'What is turnkey?', href: '/turnkey-interiors' },
  { label: 'Pricing Structure', href: '/pricing-structure' },
  { label: 'Compare', href: '/compare' },
  {
    label: 'Interior Designers in West Bengal',
    href: '/interior-designers/west-bengal',
  },
  { label: 'All Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Cost Calculator', href: '/estimate' },
  { label: '3D Visualisation', href: '/3d-visualisation' },
  { label: 'Lookbooks', href: '/lookbooks' },
  { label: '10-Year Warranty', href: '/warranty' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
  { label: 'Terms & Conditions', href: '/terms-conditions' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
];

function Column({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="mb-4 text-xs font-semibold tracking-[0.2em] text-white/60 uppercase">
        {title}
      </h2>
      {children}
    </div>
  );
}

// inline-block + padding so each link clears the 24px minimum tap size;
// the list gaps shrink to match so the footer keeps its rhythm.
const linkCls =
  'inline-block py-1 text-sm text-white/75 transition-colors hover:text-white';

/** A few Kolkata neighbourhood pages to link from every footer. */
const POPULAR_NEIGHBOURHOODS = [
  'ballygunge',
  'alipore',
  'salt-lake',
  'new-town',
  'jadavpur',
  'behala',
  'tangra',
  'park-street',
  'dum-dum',
  'garia',
];

/** The biggest Siliguri addresses and a few Siliguri services, linked from every footer. */
const POPULAR_SILIGURI_NEIGHBOURHOODS = [
  'hill-cart-road',
  'sevoke-road',
  'pradhan-nagar',
  'matigara',
  'bagdogra',
  'champasari',
];
const POPULAR_SILIGURI_SERVICES = [
  'full-home-interiors',
  'modular-kitchen',
  '2bhk-interior-design',
  'renovation-remodeling',
];

/**
 * Site-wide footer with the full internal-link mesh: services, cities,
 * states, blog categories, company pages and NAP data. Rendered from the root
 * layout beneath every page; existing page components are untouched.
 */
export default function SiteFooter({
  categories = [],
}: {
  /** CMS room categories, linked to their gallery pages. */
  categories?: CategoryCard[];
}) {
  const year = new Date().getFullYear();
  const kolkata = CITIES.find((c) => c.slug === 'kolkata');
  const otherCities = CITIES.filter(
    (c) => c.state === 'west-bengal' && c.slug !== 'kolkata' && c.tier <= 2,
  ).slice(0, 12);
  const popularCities = kolkata ? [kolkata, ...otherCities] : otherCities;
  const neighbourhoods = POPULAR_NEIGHBOURHOODS.map((slug) =>
    NEIGHBOURHOOD_PLAN.find((n) => n.slug === slug && n.city === 'kolkata'),
  ).filter((n): n is NonNullable<typeof n> => Boolean(n));
  const silNeighbourhoods = POPULAR_SILIGURI_NEIGHBOURHOODS.map((slug) =>
    NEIGHBOURHOOD_PLAN.find((n) => n.slug === slug && n.city === 'siliguri'),
  ).filter((n): n is NonNullable<typeof n> => Boolean(n));
  const silServices = POPULAR_SILIGURI_SERVICES.map((slug) =>
    SERVICES.find((sv) => sv.slug === slug),
  ).filter((sv): sv is NonNullable<typeof sv> => Boolean(sv));

  return (
    <footer
      className="relative z-10 bg-black text-white"
      aria-label="Site footer"
    >
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-28 sm:pb-24">
        {/* Top: brand + NAP */}
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-2xl font-bold tracking-tight">Silver Storey</p>
            <p className="mt-1 text-xs tracking-[0.25em] text-white/60 uppercase">
              {SITE.tagline}
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">
              {SITE.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`tel:${SITE.phoneE164}`}
                className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform hover:scale-105"
              >
                Call {SITE.phoneDisplay}
              </a>
              <a
                href={SITE.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/70 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-black"
              >
                Book Free Consultation
              </a>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <SocialLinks variant="dark" className="flex-wrap" />
              {/* The Maps listing is where the public reviews live; linking
                  it from every page is how assistants tie the two together. */}
              {SITE.googleBusinessProfile && (
                <a
                  href={SITE.googleBusinessProfile}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="inline-flex h-10 items-center rounded-full border border-white/20 px-4 text-sm text-white/70 transition-colors hover:border-white/60 hover:bg-white hover:text-black"
                >
                  Google Business Profile
                </a>
              )}
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            <Column title="Head office and workshop">
              <address className="text-sm leading-relaxed text-white/75 not-italic">
                {SITE.address.street},<br />
                {SITE.address.city}, {SITE.address.region}{' '}
                {SITE.address.postalCode}, {SITE.address.countryName}
              </address>
              <p className="mt-3 text-sm text-white/75">
                <a href={`mailto:${SITE.email}`} className="hover:text-white">
                  {SITE.email}
                </a>
                <br />
                <a href={`tel:${SITE.phoneE164}`} className="hover:text-white">
                  {SITE.phoneDisplay}
                </a>
                <span className="text-white/40"> · </span>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp
                </a>
              </p>
              <p className="mt-3 text-xs text-white/50">
                Mon–Sat, 10:00–19:00 IST · Kolkata and West Bengal
              </p>
            </Column>
            <Column title="Why Silver Storey">
              <ul className="space-y-1.5 text-sm text-white/75">
                <li>Complimentary 3D visualisation</li>
                <li>Transparent, itemised pricing</li>
                <li>Delivery within 45 days of design sign-off</li>
                <li>10-year warranty</li>
                <li>
                  {SITE.stats.yearsExperience} years ·{' '}
                  {SITE.stats.sqftTransformed} sq ft delivered
                </li>
                <li className="text-white/50">
                  Brands we specify: {SITE.brandPartners.join(', ')}
                </li>
              </ul>
            </Column>
          </div>
        </div>

        {/* Middle: link columns */}
        <div className="grid gap-10 border-b border-white/10 py-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          <Column title="Services">
            <ul>
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={servicePath(s)}
                    prefetch={false}
                    className={linkCls}
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Column>
          <Column title="Interior designers in West Bengal">
            <ul>
              {popularCities.map((c) => (
                <li key={c.slug}>
                  <Link href={cityPath(c)} prefetch={false} className={linkCls}>
                    Interior Designers in {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/interior-designers/west-bengal"
                  className={`${linkCls} font-semibold text-white`}
                >
                  All Kolkata and West Bengal pages →
                </Link>
              </li>
            </ul>
          </Column>
          <Column title="Browse by room">
            <ul>
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link href={`/gallery/${category.slug}`} className={linkCls}>
                    {category.name} Interiors
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/gallery"
                  className={`${linkCls} font-semibold text-white`}
                >
                  Full gallery →
                </Link>
              </li>
            </ul>
          </Column>
          <Column title="Company">
            <ul>
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Column>
          <Column title="Guides & resources">
            <ul>
              {BLOG_CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={categoryPath(c.slug)}
                    prefetch={false}
                    className={linkCls}
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/blog"
                  className={`${linkCls} font-semibold text-white`}
                >
                  All articles →
                </Link>
              </li>
            </ul>
          </Column>
        </div>

        {/* Kolkata neighbourhoods and West Bengal districts */}
        <div className="border-b border-white/10 py-10">
          <h2 className="mb-4 text-xs font-semibold tracking-[0.2em] text-white/60 uppercase">
            Kolkata neighbourhoods
          </h2>
          <p className="text-sm leading-7 text-white/70">
            {neighbourhoods.map((n) => (
              <React.Fragment key={n.slug}>
                <Link
                  href={`/interior-designers/west-bengal/kolkata/${n.slug}`}
                  prefetch={false}
                  className="hover:text-white"
                >
                  {n.name}
                </Link>
                <span className="text-white/30"> · </span>
              </React.Fragment>
            ))}
            <Link
              href="/interior-designers/west-bengal/kolkata"
              className="font-semibold text-white"
            >
              All Kolkata neighbourhoods
            </Link>
          </p>
          <h2 className="mt-8 mb-4 text-xs font-semibold tracking-[0.2em] text-white/60 uppercase">
            Siliguri
          </h2>
          <p className="text-sm leading-7 text-white/70">
            {silNeighbourhoods.map((n) => (
              <React.Fragment key={n.slug}>
                <Link
                  href={`/interior-designers/west-bengal/siliguri/${n.slug}`}
                  prefetch={false}
                  className="hover:text-white"
                >
                  {n.name}
                </Link>
                <span className="text-white/30"> · </span>
              </React.Fragment>
            ))}
            {silServices.map((sv) => (
              <React.Fragment key={sv.slug}>
                <Link
                  href={serviceSiliguriPath(sv)}
                  prefetch={false}
                  className="hover:text-white"
                >
                  {sv.shortName} in Siliguri
                </Link>
                <span className="text-white/30"> · </span>
              </React.Fragment>
            ))}
            <Link
              href="/interior-designers/west-bengal/siliguri"
              className="font-semibold text-white"
            >
              Interior designers in Siliguri
            </Link>
          </p>
          <h2 className="mt-8 mb-4 text-xs font-semibold tracking-[0.2em] text-white/60 uppercase">
            West Bengal districts
          </h2>
          <p className="text-sm leading-7 text-white/70">
            {DISTRICT_PLAN.map((d) => (
              <React.Fragment key={d.slug}>
                <Link
                  href={`/interior-designers/west-bengal/districts/${d.slug}`}
                  prefetch={false}
                  className="hover:text-white"
                >
                  {d.name}
                </Link>
                <span className="text-white/30"> · </span>
              </React.Fragment>
            ))}
            <Link
              href="/interior-designers/west-bengal"
              className="font-semibold text-white"
            >
              All of West Bengal
            </Link>
          </p>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 pt-8 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.legalName}. All rights reserved. Interior designers
            headquartered in Kolkata, serving Kolkata and West Bengal.
          </p>
          <p className="flex flex-wrap gap-4">
            <Link href="/sitemap-index.xml" className="hover:text-white">
              Sitemap
            </Link>
            <Link href="/terms-conditions" className="hover:text-white">
              Terms
            </Link>
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
