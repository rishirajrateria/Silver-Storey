import React from 'react';
import EstimatePopup from '@/components/EstimatePopup';
import { SITE } from '@/lib/seo/site';
import {
  LOCATIONS_LAST_REVIEWED,
  lastReviewedLabel,
} from '@/lib/locations/meta';

const BUTTON =
  'btn-bump inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium';

/**
 * What sits straight under the H1 of a location page: the call, WhatsApp and
 * free-estimate buttons, the place's own introduction, and the date the copy
 * was last reviewed. The answer-first sentence is the hero subtitle above.
 */
export default function PlaceIntro({
  intro,
  children,
}: {
  /** The place's own introductory paragraph (what it is, what it is known for). */
  intro?: string;
  /** Extra block under the buttons, e.g. the studio facts on the Kolkata page. */
  children?: React.ReactNode;
}) {
  return (
    <section
      className="mx-auto max-w-6xl px-6 pb-8"
      aria-label="Contact and introduction"
    >
      <div className="flex flex-wrap gap-3">
        <a
          href={`tel:${SITE.phoneE164}`}
          className={`${BUTTON} bg-black text-white`}
        >
          Call {SITE.phoneDisplay}
        </a>
        <a
          href={SITE.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={`${BUTTON} border border-black/80 text-black`}
        >
          WhatsApp us
        </a>
        <EstimatePopup
          className={`${BUTTON} border border-black/80 bg-transparent text-black`}
        >
          Get free estimate
        </EstimatePopup>
      </div>
      {intro && (
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-black/70 sm:text-base">
          {intro}
        </p>
      )}
      {children}
      <p className="mt-4 text-xs text-black/60">
        Last reviewed:{' '}
        <time dateTime={LOCATIONS_LAST_REVIEWED}>{lastReviewedLabel()}</time>
      </p>
    </section>
  );
}
