'use client';

import React, { useEffect, useRef, useState } from 'react';

import { SITE } from '@/lib/seo/site';
import { FOOTER_VIDEO, FOOTER_VIDEO_POSTER, FOOTER_VIDEO_WEBM } from '../media';

const VIDEO_MP4 = FOOTER_VIDEO;
const VIDEO_WEBM = FOOTER_VIDEO_WEBM;
const VIDEO_POSTER = FOOTER_VIDEO_POSTER;

export default function Footer({
  heading = 'Designs for the Bold of Heart',
  headingLevel = 'h2',
}: {
  heading?: string;
  /** The contact page makes this its page heading; elsewhere it is a closing band. */
  headingLevel?: 'h1' | 'h2';
} = {}) {
  const Heading = headingLevel;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  // Only fetch the background video once the section is close to the
  // viewport, so it never competes with above-the-fold content.
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: '600px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-black">
        {shouldLoad && (
          <video
            className="absolute inset-0 h-full w-full object-cover opacity-60"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={VIDEO_POSTER ?? undefined}
            aria-hidden="true"
          >
            <source src={VIDEO_WEBM} type="video/webm" />
            <source src={VIDEO_MP4} type="video/mp4" />
          </video>
        )}
      </div>

      <div className="relative z-10 flex w-full flex-col items-center justify-center px-4 text-center">
        <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-white/95 uppercase sm:text-sm">
          Delivering complicated craftsmanship is our expertise
        </p>
        <Heading className="mb-12 text-4xl font-normal text-white sm:text-5xl md:text-6xl lg:text-[5rem]">
          {heading}
        </Heading>

        <div className="flex w-full flex-col items-center gap-4 sm:gap-5">
          <a
            href={`tel:${SITE.phoneE164}`}
            className="flex w-full max-w-52 items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-medium text-black transition-transform hover:scale-105 sm:max-w-64"
          >
            Call {SITE.phoneDisplay}
          </a>
          <a
            href={SITE.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full max-w-52 items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-medium text-black transition-transform hover:scale-105 sm:max-w-64"
          >
            Book a meeting
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="flex w-full max-w-72 items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-medium text-black transition-transform hover:scale-105 sm:max-w-80"
          >
            Email - {SITE.email}
          </a>
          <a
            href={SITE.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full max-w-52 items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-medium text-black transition-transform hover:scale-105 sm:max-w-64"
          >
            Book Free Consultation
          </a>
        </div>
      </div>
    </div>
  );
}
