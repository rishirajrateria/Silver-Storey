'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { SITE } from '@/lib/seo/site';
import { useMenuCategories } from '@/features/Gallery/CategoriesContext';
import SocialLinks from '@/components/SocialLinks';
import { useModalA11y } from '@/hooks/useModalA11y';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  projectPages?: { title: string; slug: string }[];
  /** CMS room categories, shown as their own menu group. */
  categories?: { name: string; slug: string }[];
}

interface NavLinkItem {
  label: string;
  href: string;
  note?: string;
}

/**
 * Grouping keeps a seventeen-item menu scannable: people arrive either to
 * browse the work, to price a project, or to deal with the company.
 */
const EXPLORE: NavLinkItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services & Prices', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Projects', href: '/projects' },
  { label: 'West Bengal', href: '/interior-designers/west-bengal' },
  { label: 'Blog', href: '/blog' },
];

const PLAN: NavLinkItem[] = [
  { label: 'Cost Calculator', href: '/estimate', note: 'with EMI' },
  { label: '3D Visualisation', href: '/3d-visualisation', note: 'free' },
  { label: 'Lookbooks', href: '/lookbooks', note: 'PDF' },
  { label: 'How it Works', href: '/how-it-works' },
  { label: 'Pricing Structure', href: '/pricing-structure' },
  { label: '10-Year Warranty', href: '/warranty' },
  { label: 'What is turnkey?', href: '/turnkey-interiors' },
  { label: 'Compare us', href: '/compare' },
];

const COMPANY: NavLinkItem[] = [
  { label: 'About Us', href: '/about-us' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms-conditions' },
];

/**
 * The places people most often look for, so the commonest journey is one tap.
 * Hardcoded rather than derived so the location datasets stay out of the
 * client bundle; `features.test.ts` checks every path still resolves.
 */
export const MENU_CITIES: { label: string; href: string }[] = [
  { label: 'Kolkata', href: '/interior-designers/west-bengal/kolkata' },
  { label: 'Howrah', href: '/interior-designers/west-bengal/howrah' },
  { label: 'Siliguri', href: '/interior-designers/west-bengal/siliguri' },
  { label: 'Durgapur', href: '/interior-designers/west-bengal/durgapur' },
  { label: 'Asansol', href: '/interior-designers/west-bengal/asansol' },
];

/** Kolkata and Siliguri neighbourhood pages linked from the menu (slugs from the plan). */
export const MENU_NEIGHBOURHOODS: { label: string; href: string }[] = [
  {
    label: 'Salt Lake',
    href: '/interior-designers/west-bengal/kolkata/salt-lake',
  },
  {
    label: 'New Town',
    href: '/interior-designers/west-bengal/kolkata/new-town',
  },
  {
    label: 'Ballygunge',
    href: '/interior-designers/west-bengal/kolkata/ballygunge',
  },
  {
    label: 'Jadavpur',
    href: '/interior-designers/west-bengal/kolkata/jadavpur',
  },
  {
    label: 'Hill Cart Road',
    href: '/interior-designers/west-bengal/siliguri/hill-cart-road',
  },
  {
    label: 'Pradhan Nagar',
    href: '/interior-designers/west-bengal/siliguri/pradhan-nagar',
  },
];

const linkClass =
  'group flex items-baseline gap-2 py-2 text-[17px] leading-snug font-medium text-black/70 transition-colors duration-150 hover:text-black sm:text-lg';

const pillClass =
  'inline-flex rounded-full border border-black/15 bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:border-black/40';

const groupTitleClass =
  'mb-3 text-xs font-semibold tracking-[0.25em] text-[#6b1a1a] uppercase';

function NavColumn({
  title,
  links,
  onClose,
  delay,
}: {
  title: string;
  links: NavLinkItem[];
  onClose: () => void;
  delay: number;
}) {
  return (
    <div className="menu-in" style={{ animationDelay: `${delay}ms` }}>
      <h2 className={groupTitleClass}>{title}</h2>
      <ul className="-mx-2 list-none">
        {links.map((item) => (
          <li key={item.href}>
            <Link href={item.href} onClick={onClose} className={linkClass}>
              <span className="relative px-2">
                {item.label}
                <span
                  aria-hidden
                  className="absolute inset-x-2 -bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-200 group-hover:scale-x-100"
                />
              </span>
              {item.note && (
                <span className="rounded-full bg-black/5 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-black/60 uppercase">
                  {item.note}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Every link the menu offers, with no state of its own. The open overlay
 * shows it; the closed menu keeps it in the document (hidden) so the site's
 * navigation exists in the HTML for crawlers that never run JavaScript.
 */
function MenuLinks({
  explore,
  rooms,
  onClose,
}: {
  explore: NavLinkItem[];
  rooms: NavLinkItem[];
  onClose: () => void;
}) {
  return (
    <>
      <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2 xl:grid-cols-3">
        <NavColumn
          title="Explore"
          links={explore}
          onClose={onClose}
          delay={100}
        />
        <NavColumn
          title="Plan your project"
          links={PLAN}
          onClose={onClose}
          delay={160}
        />
        <NavColumn
          title="Company"
          links={COMPANY}
          onClose={onClose}
          delay={220}
        />
      </div>

      {rooms.length > 0 && (
        <div
          className="menu-in mt-10 border-t border-black/10 pt-6"
          style={{ animationDelay: '250ms' }}
        >
          <h2 className={groupTitleClass}>Browse by room</h2>
          <ul className="flex list-none flex-wrap gap-2">
            {rooms.map((room) => (
              <li key={room.href}>
                <Link href={room.href} onClick={onClose} className={pillClass}>
                  {room.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/gallery"
                onClick={onClose}
                className="inline-flex rounded-full px-4 py-2 text-sm font-semibold text-black underline underline-offset-2"
              >
                Full gallery →
              </Link>
            </li>
          </ul>
        </div>
      )}

      {/* Straight to the commonest journey: "designers in my city" */}
      <div
        className="menu-in mt-10 border-t border-black/10 pt-6"
        style={{ animationDelay: '290ms' }}
      >
        <h2 className={groupTitleClass}>Kolkata and West Bengal</h2>
        <ul className="flex list-none flex-wrap gap-2">
          {[...MENU_CITIES, ...MENU_NEIGHBOURHOODS].map((city) => (
            <li key={city.href}>
              <Link href={city.href} onClick={onClose} className={pillClass}>
                {city.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/interior-designers/west-bengal"
              onClick={onClose}
              className="inline-flex rounded-full px-4 py-2 text-sm font-semibold text-black underline underline-offset-2"
            >
              All of West Bengal →
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}

export default function MenuOverlay({
  isOpen,
  onClose,
  projectPages = [],
  categories,
}: MenuOverlayProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const restoreFocusTo = useRef<Element | null>(null);
  // Every page inside the site layout supplies these; an explicit prop wins.
  const fromContext = useMenuCategories();

  // Declared before the focus effect so its cleanup (lifting `inert`) runs
  // first and focus can return to the menu button. Tab stays inside the menu,
  // the page behind is inert, Escape closes.
  useModalA11y(isOpen, dialogRef, onClose);

  useEffect(() => {
    if (!isOpen) return;

    restoreFocusTo.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      if (restoreFocusTo.current instanceof HTMLElement)
        restoreFocusTo.current.focus();
    };
  }, [isOpen]);

  // CMS project pages sit with the rest of the work, before the wider listings.
  const explore: NavLinkItem[] = [
    ...EXPLORE.slice(0, 4),
    ...projectPages.map(({ title, slug }) => ({
      label: title,
      href: `/projects/${slug}`,
    })),
    ...EXPLORE.slice(4),
  ];

  // Rooms come from the CMS, so the menu follows whatever the studio adds.
  const rooms: NavLinkItem[] = (categories ?? fromContext).map(
    ({ name, slug }) => ({
      label: name,
      href: `/gallery/${slug}`,
    }),
  );

  // Closed: the links stay in the document but out of the layout, the
  // accessibility tree and the tab order, so nothing about keyboard use or
  // focus changes while the real navigation is still there for crawlers.
  if (!isOpen) {
    return (
      <nav aria-label="Primary" hidden>
        <MenuLinks explore={explore} rooms={rooms} onClose={onClose} />
      </nav>
    );
  }

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="menu-veil fixed inset-0 z-100 overflow-y-auto bg-[#e9e4df] text-black"
    >
      {/* Daylight drifting across the cream. Viewport-anchored rather than
          scrolling with the panel, so it reads as light in the room instead
          of as content. See .menu-sheen in globals.css. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <span className="menu-sheen menu-sheen-a" />
        <span className="menu-sheen menu-sheen-b" />
      </div>

      <div className="relative mx-auto flex min-h-full w-full max-w-7xl flex-col px-6 py-6 sm:px-10 sm:py-8">
        {/* Top bar */}
        <div className="menu-in flex items-center justify-between gap-4">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-3 transition-opacity hover:opacity-80"
          >
            {/* The mark is light-on-dark everywhere else on the site, so it
                keeps its dark ground here rather than vanishing into the cream */}
            <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-black">
              <img
                src="/images/home_logo.avif"
                alt=""
                width={78}
                height={78}
                className="h-full w-full origin-center scale-[0.78] object-cover"
              />
            </span>
            <span>
              <span className="block text-sm font-semibold tracking-[0.2em] uppercase">
                {SITE.name}
              </span>
              <span className="block text-[11px] text-black/60">
                {SITE.tagline}
              </span>
            </span>
          </Link>

          <button
            ref={closeRef}
            onClick={onClose}
            className="flex h-11 shrink-0 items-center gap-2 rounded-full border border-black/20 px-4 text-sm font-medium text-black transition-colors hover:bg-black/5"
          >
            Close
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden
            >
              <path
                d="M18 6L6 18M6 6l12 12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Search */}
        <form
          action="/search"
          method="get"
          role="search"
          onSubmit={onClose}
          className="menu-in relative mt-8 max-w-xl"
          style={{ animationDelay: '60ms' }}
        >
          <label htmlFor="menu-search" className="sr-only">
            Search the site
          </label>
          <svg
            aria-hidden
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-black/55"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
          </svg>
          <input
            id="menu-search"
            type="search"
            name="q"
            placeholder="Search cities, services, ideas…"
            autoComplete="off"
            className="h-12 w-full rounded-full border border-black/15 bg-white pr-24 pl-11 text-[15px] text-black transition-colors placeholder:text-black/55 focus:border-black/60 focus:outline-none"
          />
          <button
            type="submit"
            className="absolute top-1.5 right-1.5 h-9 rounded-full bg-black px-4 text-sm font-medium text-white transition-opacity hover:opacity-85"
          >
            Search
          </button>
        </form>

        {/* Body */}
        <div className="grid flex-1 gap-10 py-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-14">
          <nav aria-label="Primary">
            <MenuLinks explore={explore} rooms={rooms} onClose={onClose} />
          </nav>

          {/* Side panel: the two things people open a menu to do */}
          <aside
            className="menu-in flex flex-col gap-4"
            style={{ animationDelay: '260ms' }}
          >
            <Link
              href="/estimate"
              onClick={onClose}
              className="group rounded-2xl bg-black p-6 text-white transition-opacity duration-200 hover:opacity-85"
            >
              <span className="block text-xs font-semibold tracking-[0.25em] text-white/70 uppercase">
                Free · 60 seconds
              </span>
              <span className="mt-2 block text-2xl leading-tight font-bold tracking-tight">
                Get an instant estimate
              </span>
              <span className="mt-2 block text-sm text-white/70">
                Your city, your home size, your finish — with an EMI figure.
              </span>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                Open the calculator
                <span
                  aria-hidden
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </span>
            </Link>

            <div className="glass-panel rounded-2xl p-6">
              <h2 className="mb-4 text-xs font-semibold tracking-[0.25em] text-[#6b1a1a] uppercase">
                Talk to a designer
              </h2>
              <ul className="list-none space-y-3 text-sm">
                <li>
                  <a
                    href={`tel:${SITE.phoneE164}`}
                    className="font-semibold text-black underline underline-offset-2"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-black/70 underline underline-offset-2 transition-colors hover:text-black"
                  >
                    WhatsApp us
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-black/70 underline underline-offset-2 transition-colors hover:text-black"
                  >
                    {SITE.email}
                  </a>
                </li>
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-black/45">
                {SITE.address.locality}, {SITE.address.city} — projects in
                Kolkata and West Bengal. Mon–Sat, 10:00–19:00 IST.
              </p>
            </div>
          </aside>
        </div>

        {/* Footer strip */}
        <div
          className="menu-in mt-auto flex flex-col gap-4 border-t border-black/10 pt-6 sm:flex-row sm:items-center sm:justify-between"
          style={{ animationDelay: '300ms' }}
        >
          <p className="text-xs text-black/60">
            © {new Date().getFullYear()} {SITE.name}. Interior designers in{' '}
            {SITE.address.city}, serving West Bengal.
          </p>
          <SocialLinks />
        </div>
      </div>
    </div>
  );
}
