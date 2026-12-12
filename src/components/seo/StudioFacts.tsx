import React from 'react';
import Link from 'next/link';
import { SITE } from '@/lib/seo/site';
import { openingHoursLabel } from '@/lib/locations/content';

/**
 * Who runs the studio, where it is and when it is open: the entity facts the
 * Kolkata page states near the top. Everything comes from site.ts.
 */
export default function StudioFacts() {
  const a = SITE.address;
  return (
    <dl className="glass-panel mt-6 grid max-w-3xl gap-4 rounded-xl p-5 text-sm text-black/70 sm:grid-cols-3 sm:text-base">
      <div>
        <dt className="text-xs font-semibold tracking-wide text-black/60 uppercase">
          Founded {SITE.foundingYear} by
        </dt>
        <dd>
          {SITE.founders.map((f, i) => (
            <span key={f.slug}>
              {i > 0 && ' and '}
              <Link
                href="/about-us"
                className="font-medium text-black underline underline-offset-2"
              >
                {f.name}
              </Link>
            </span>
          ))}
        </dd>
      </div>
      <div>
        <dt className="text-xs font-semibold tracking-wide text-black/60 uppercase">
          Head office and workshop
        </dt>
        <dd>
          <address className="not-italic">
            {a.street}, {a.city} {a.postalCode}
          </address>
        </dd>
      </div>
      <div>
        <dt className="text-xs font-semibold tracking-wide text-black/60 uppercase">
          Open
        </dt>
        <dd>{openingHoursLabel()}</dd>
      </div>
    </dl>
  );
}
