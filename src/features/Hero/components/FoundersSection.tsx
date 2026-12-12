import React from 'react';
import Link from 'next/link';
import { SITE } from '@/lib/seo/site';
import { founders } from '../constants';

function FounderCard({ founder }: { founder: (typeof founders)[number] }) {
  return (
    <div className="flex flex-col items-center">
      <div className="aspect-4/5 w-full max-w-md overflow-hidden rounded-3xl bg-black/5 shadow-md">
        <img
          loading="lazy"
          decoding="async"
          src={founder.image}
          alt={`${founder.firstName} ${founder.lastName}, ${founder.role}`}
          width={624}
          height={624}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="mt-4 text-base leading-tight font-bold text-black sm:mt-6 sm:text-xl md:text-2xl">
        {founder.firstName}
        <br />
        {founder.lastName}
      </div>
      <p className="mt-2 text-sm text-black/60">{founder.role}</p>
    </div>
  );
}

export default function FoundersSection({
  brochureUrl,
}: {
  brochureUrl?: string;
}) {
  const names = SITE.founders.map((f) => f.name).join(' and ');
  return (
    <div className="cursor-default bg-white pt-0 pb-16 text-center sm:pb-24">
      <h2 className="mb-12 text-3xl font-light tracking-wide text-black sm:mb-16 sm:text-4xl">
        Our founders
      </h2>

      {/* Each founder is rendered once; two columns fit from phone width up. */}
      <div className="mx-auto max-w-280 px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-4 sm:gap-8 md:gap-16">
          {founders.map((founder) => (
            <FounderCard key={founder.alt} founder={founder} />
          ))}
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-4xl px-6">
        <p className="text-sm leading-relaxed font-medium text-black/70 sm:text-base">
          {names} founded {SITE.name} in {SITE.foundingYear}. Read about their
          training and roles on the{' '}
          <Link href="/about-us" className="underline underline-offset-2">
            about us page
          </Link>
          .
        </p>

        {/* Only offer the brochure when there is one to give. */}
        {brochureUrl && (
          <div className="mt-10">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mx-auto mb-8 h-8 w-8 text-black"
              aria-hidden="true"
            >
              <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
              <line x1="16" y1="8" x2="2" y2="22" />
              <line x1="17.5" y1="15" x2="9" y2="6.5" />
            </svg>

            <h2 className="font-regular -tracking-tightest mb-8 text-4xl text-black sm:text-5xl lg:text-6xl">
              Download Brochure
            </h2>

            <a
              href={brochureUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="rounded-full border border-black/80 bg-transparent px-8 py-2.5 text-sm font-medium text-black transition-colors hover:bg-black hover:text-white"
            >
              Download
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
