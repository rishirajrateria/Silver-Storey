import React from 'react';
import Link from 'next/link';
import PageShell from '@/components/seo/PageShell';
import Breadcrumbs, { type Crumb } from '@/components/seo/Breadcrumbs';
import CTASection from '@/components/seo/CTASection';
import FAQSection from '@/components/seo/FAQSection';
import { LastUpdated } from '@/components/seo/Prose';
import { SCOPES } from '@/lib/estimate';
import { BASE_PRICING, formatINR } from '@/lib/locations/content';
import { SERVICES, servicePath } from '@/lib/services';
import { SITE } from '@/lib/seo/site';
import { PRICING_FAQS } from './faqs';

const BULLET = (
  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full border border-black/70" />
);

/** The estimate scopes link to the matching service page via the price book. */
function scopeServicePath(key: string): string | undefined {
  const slug = BASE_PRICING.find((row) => row.key === key)?.serviceSlug;
  return slug ? servicePath(slug) : undefined;
}

/** Commercial work is quoted per sq ft; every other starting price is per scope. */
function servicePrice(service: (typeof SERVICES)[number]): string {
  const price = formatINR(service.startingPriceINR ?? 0);
  return service.category === 'commercial' ? `${price} / sq ft` : price;
}

const PRICED_SERVICES = SERVICES.filter((s) => s.startingPriceINR);

/**
 * A server component: the price tables and the payment schedule are the
 * substance of this page and must be in the HTML for crawlers that do not
 * run JavaScript. Only the floating controls (PageShell) are client-side.
 */
export default function PricingPage({
  projectPages = [],
  crumbs,
}: {
  projectPages?: { title: string; slug: string }[];
  crumbs: Crumb[];
}) {
  return (
    <PageShell projectPages={projectPages}>
      <div>
        {/* ── Hero ── */}
        <section
          className="flex flex-col items-center justify-center px-6 pt-24 pb-16 text-center sm:pt-32 sm:pb-20"
          style={{
            background:
              'linear-gradient(to bottom, rgba(20, 18, 16, 0.8) 0%, rgba(50, 45, 40, 0.5) 40%, #f2efea 85%, #f4f1ed 100%)',
          }}
        >
          {/* Logo */}
          <div className="mb-4 w-16 sm:w-20">
            <img
              src="/images/home_logo.avif"
              alt="Silver Storey logo"
              className="h-auto w-full object-contain"
            />
          </div>

          {/* Brand name */}
          <p className="mb-3 text-sm font-light tracking-[0.25em] text-black/80 sm:text-base">
            Silver Storey&apos;s
          </p>

          {/* Page title */}
          <h1 className="mb-5 text-4xl leading-tight font-bold tracking-tight text-black sm:text-5xl md:text-6xl lg:text-7xl">
            Interior Design Prices &amp; Payment Schedule
          </h1>

          {/* Subtitle */}
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-black/60 sm:text-base">
            Published starting prices by room and home size, an itemised quote
            for every project, and a payment schedule you can read before you
            call us.
          </p>
        </section>

        {/* ── Content ── */}
        <div>
          <section className="mx-auto max-w-4xl px-6 pb-24 sm:px-10 sm:pb-32 lg:px-8">
            <Breadcrumbs items={crumbs} />

            {/* Intro */}
            <p className="mb-3 text-base leading-relaxed text-black sm:text-lg">
              Below are our starting prices for Kolkata, followed by the payment
              schedule for modular and on-site work. Every project is priced
              line by line in an itemised quote.
            </p>
            <LastUpdated className="mb-10 sm:mb-12" />

            {/* ── Commitment ── */}
            <p className="glass-panel mb-10 rounded-xl px-6 py-5 text-base leading-relaxed font-medium text-black sm:mb-12">
              {SITE.commitment}
            </p>

            {/* ── Starting prices by scope ── */}
            <div className="mb-10 sm:mb-12">
              <h2 className="mb-2 text-base font-bold text-black sm:text-lg">
                Starting prices by room and home size
              </h2>
              <p className="mb-6 text-sm leading-relaxed text-black sm:text-base">
                Kolkata baseline, which we also use for the rest of West Bengal.
                The range runs from an Essential finish (BWP ply, laminate
                shutters, standard hardware) to Luxury (veneer, stone, glass and
                bespoke joinery). Every quote is itemised.
              </p>
              <div className="glass-panel overflow-hidden rounded-xl">
                <table className="w-full text-left text-sm sm:text-base">
                  <thead className="bg-black text-white">
                    <tr>
                      <th scope="col" className="px-5 py-3 font-semibold">
                        Scope
                      </th>
                      <th scope="col" className="px-5 py-3 font-semibold">
                        Starting from
                      </th>
                      <th
                        scope="col"
                        className="hidden px-5 py-3 font-semibold sm:table-cell"
                      >
                        Typical range
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10">
                    {SCOPES.map((scope) => {
                      const href = scopeServicePath(scope.key);
                      return (
                        <tr key={scope.key}>
                          <td className="px-5 py-3 text-black">
                            {href ? (
                              <Link
                                href={href}
                                className="underline-offset-2 hover:underline"
                              >
                                {scope.label}
                              </Link>
                            ) : (
                              scope.label
                            )}
                          </td>
                          <td className="px-5 py-3 font-semibold text-[#6b1a1a]">
                            {formatINR(scope.from)}
                          </td>
                          <td className="hidden px-5 py-3 text-black/60 sm:table-cell">
                            {formatINR(scope.from)} – {formatINR(scope.to)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm text-black/60">
                Want a figure for your own home?{' '}
                <Link href="/estimate" className="underline underline-offset-2">
                  Use the estimate calculator
                </Link>
                , which applies your finish grade and add-ons.
              </p>
            </div>

            {/* ── Service starting prices ── */}
            <div className="mb-10 sm:mb-12">
              <h2 className="mb-2 text-base font-bold text-black sm:text-lg">
                Starting prices by service
              </h2>
              <p className="mb-6 text-sm leading-relaxed text-black sm:text-base">
                Indicative starting prices at the Kolkata baseline; the service
                page for each explains what is included.
              </p>
              <div className="glass-panel overflow-hidden rounded-xl">
                <table className="w-full text-left text-sm sm:text-base">
                  <thead className="bg-black text-white">
                    <tr>
                      <th scope="col" className="px-5 py-3 font-semibold">
                        Service
                      </th>
                      <th scope="col" className="px-5 py-3 font-semibold">
                        Starting from
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10">
                    {PRICED_SERVICES.map((service) => (
                      <tr key={service.slug}>
                        <td className="px-5 py-3 text-black">
                          <Link
                            href={servicePath(service)}
                            className="underline-offset-2 hover:underline"
                          >
                            {service.name}
                          </Link>
                        </td>
                        <td className="px-5 py-3 font-semibold whitespace-nowrap text-[#6b1a1a]">
                          {servicePrice(service)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ── Modular Projects ── */}
            <div className="mb-10 sm:mb-12">
              <h2 className="mb-2 text-base font-bold text-black sm:text-lg">
                Modular Projects
              </h2>
              <p className="mb-6 text-sm leading-relaxed text-black sm:text-base">
                Modular work is paid in two stages, after you approve the design
                and sign the contract:
              </p>

              <ol className="space-y-6">
                {/* Stage 1 */}
                <li className="ml-4">
                  <p className="mb-2 text-sm font-normal text-black sm:text-base">
                    1.&nbsp;<strong>50% Advance Payment:</strong>
                  </p>
                  <ul className="ml-6 list-none space-y-2">
                    <li className="flex gap-2 text-sm text-black sm:text-base">
                      {BULLET}
                      <span>
                        This payment confirms your order and allows us to begin
                        manufacturing the approved design.
                      </span>
                    </li>
                    <li className="flex gap-2 text-sm text-black sm:text-base">
                      {BULLET}
                      <span>
                        Payment is due upon signing the contract and before
                        production begins.
                      </span>
                    </li>
                  </ul>
                </li>

                {/* Stage 2 */}
                <li className="ml-4">
                  <p className="mb-2 text-sm font-normal text-black sm:text-base">
                    2.&nbsp;
                    <strong>50% Before Delivery of Modular Items:</strong>
                  </p>
                  <ul className="ml-6 list-none space-y-2">
                    <li className="flex gap-2 text-sm text-black sm:text-base">
                      {BULLET}
                      <span>
                        The remaining balance is due before the delivery of the
                        modular items to your site.
                      </span>
                    </li>
                    <li className="flex gap-2 text-sm text-black sm:text-base">
                      {BULLET}
                      <span>
                        The modular items are fully paid for before they leave
                        our workshop.
                      </span>
                    </li>
                    <li className="flex gap-2 text-sm text-black sm:text-base">
                      {BULLET}
                      <span>
                        Payment is made once manufacturing is complete and
                        before the items are shipped to the project location.
                      </span>
                    </li>
                  </ul>
                </li>
              </ol>
            </div>

            {/* ── On-Site Jobs ── */}
            <div className="mb-10 sm:mb-12">
              <h2 className="mb-2 text-base font-bold text-black sm:text-lg">
                On-Site Jobs
              </h2>
              <p className="mb-6 text-sm leading-relaxed text-black sm:text-base">
                On-site work is paid in three stages, after you approve the
                design and sign the contract:
              </p>

              <ol className="space-y-6">
                {/* Stage 1 */}
                <li className="ml-4">
                  <p className="mb-2 text-sm font-normal text-black sm:text-base">
                    1.&nbsp;<strong>50% Advance Payment:</strong>
                  </p>
                  <ul className="ml-6 list-none space-y-2">
                    <li className="flex gap-2 text-sm text-black sm:text-base">
                      {BULLET}
                      <span>
                        This payment confirms your booking and allows us to
                        schedule the team and purchase the necessary materials
                        for the approved design.
                      </span>
                    </li>
                    <li className="flex gap-2 text-sm text-black sm:text-base">
                      {BULLET}
                      <span>
                        Payment is due upon signing the contract and before the
                        commencement of any on-site work.
                      </span>
                    </li>
                  </ul>
                </li>

                {/* Stage 2 */}
                <li className="ml-4">
                  <p className="mb-2 text-sm font-normal text-black sm:text-base">
                    2.&nbsp;<strong>45% Mid-Stage Payment:</strong>
                  </p>
                  <ul className="ml-6 list-none space-y-2">
                    <li className="flex gap-2 text-sm text-black sm:text-base">
                      {BULLET}
                      <span>
                        This payment is due at the mid-point of the project,
                        once significant progress has been made, such as the
                        completion of foundational work or major structural
                        changes.
                      </span>
                    </li>
                  </ul>
                </li>

                {/* Stage 3 */}
                <li className="ml-4">
                  <p className="mb-2 text-sm font-normal text-black sm:text-base">
                    3.&nbsp;<strong>5% Handover Payment:</strong>
                  </p>
                  <ul className="ml-6 list-none space-y-2">
                    <li className="flex gap-2 text-sm text-black sm:text-base">
                      {BULLET}
                      <span>
                        The final payment is due upon the successful completion
                        and handover of the project.
                      </span>
                    </li>
                  </ul>
                </li>
              </ol>
            </div>

            {/* ── Cancellation and refunds ── */}
            <div className="mb-10 sm:mb-12">
              <h2 className="mb-2 text-base font-bold text-black sm:text-lg">
                Before you pay
              </h2>
              <p className="text-sm leading-relaxed text-black sm:text-base">
                This page sets out the payment stages only. It does not set
                cancellation or refund terms, including whether the booking
                token is refundable: ask us for them in writing before you pay
                anything, on {SITE.phoneDisplay} or at {SITE.email}. Warranty
                conditions are in the{' '}
                <Link
                  href="/terms-conditions"
                  className="underline underline-offset-2"
                >
                  Terms &amp; Conditions
                </Link>
                , and the warranty summary is on the{' '}
                <Link href="/warranty" className="underline underline-offset-2">
                  warranty page
                </Link>
                . Questions?{' '}
                <Link href="/contact" className="underline underline-offset-2">
                  Contact us
                </Link>
                .
              </p>
            </div>
          </section>
        </div>

        <FAQSection faqs={PRICING_FAQS} />
        <CTASection
          title="Get an itemised quote for your home"
          subtitle={SITE.commitment}
        />
      </div>
    </PageShell>
  );
}
