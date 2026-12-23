import React from 'react';
import Link from 'next/link';
import type { PriceRow } from '@/lib/locations/content';
import { formatINR } from '@/lib/locations/content';
import { servicePath } from '@/lib/services';

export default function PricingTable({
  title,
  rows,
  note,
  compact = false,
  hrefFor = (row) => servicePath(row.serviceSlug),
}: {
  title: string;
  rows: PriceRow[];
  note?: string;
  /** Three headline rows with one "starting from" column, for pages that must not repeat the whole table. */
  compact?: boolean;
  /** Where a scope links; city pages point at their own service pages. */
  hrefFor?: (row: PriceRow) => string;
}) {
  const shown = compact ? rows.slice(0, 3) : rows;
  return (
    <section
      className="mx-auto max-w-5xl px-6 py-14 sm:py-20"
      aria-labelledby="pricing-title"
    >
      <h2
        id="pricing-title"
        className="mb-3 text-2xl font-bold tracking-tight text-black sm:text-3xl"
      >
        {title}
      </h2>
      <p className="mb-8 max-w-2xl text-sm text-black/55 sm:text-base">
        {note ??
          'Indicative starting estimates. Every Silver Storey quote is itemised — consultation, site measurement and 3D visualisation are complimentary.'}
      </p>
      <div className="glass-panel overflow-hidden rounded-xl">
        <table className="w-full text-left text-sm sm:text-base">
          <thead className="bg-black text-white">
            <tr>
              <th scope="col" className="px-5 py-3 font-semibold">
                Scope
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                {compact ? 'Starting from (Kolkata baseline)' : 'Typical range'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/10">
            {shown.map((r) => (
              <tr key={r.key}>
                <td className="px-5 py-3 text-black">
                  <Link
                    href={hrefFor(r)}
                    className="underline-offset-2 hover:underline"
                  >
                    {r.label}
                  </Link>
                </td>
                <td className="px-5 py-3 font-semibold text-[#6b1a1a]">
                  {compact
                    ? formatINR(r.from)
                    : `${formatINR(r.from)} – ${formatINR(r.to)}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-black/60">
        <Link
          href="/pricing-structure"
          className="underline underline-offset-2"
        >
          All starting prices and payment terms
        </Link>
        {' · '}
        <Link href="/estimate" className="underline underline-offset-2">
          Cost calculator
        </Link>
      </p>
    </section>
  );
}
