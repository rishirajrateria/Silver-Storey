import React from 'react';
import { SITE } from '@/lib/seo/site';

// Keyed by founder slug so a renamed constant can never orphan a biography.
// Only facts the studio can stand behind: training, the kind of work and the
// route into the business. No adjectives.
const bios: Record<string, string> = {
  'palak-singhania':
    'Palak is an interior design graduate of the J.D. Birla Institute, Kolkata. She leads design at Silver Storey and has worked on residential and commercial spaces. Her view of the work: ‘No two projects are the same’.',
  'subham-bhattacharya':
    'Subham is a civil engineer. After graduating he worked with construction firms, on project execution and site management, before co-founding Silver Storey, where he heads execution.',
};

export default function AboutFoundersSection() {
  return (
    <div className="cursor-default bg-neutral-300 pt-16 pb-16 text-center sm:pt-24 sm:pb-24">
      <h2 className="mb-12 text-3xl font-light tracking-wide text-black sm:mb-16 sm:text-4xl">
        Meet the founders
      </h2>

      <div className="mx-auto max-w-280 px-6">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-8 md:gap-16">
          {SITE.founders.map((founder) => (
            <div key={founder.slug} className="flex flex-col items-center">
              <div className="aspect-4/5 w-full max-w-md overflow-hidden rounded-3xl bg-black/5 shadow-md transition-transform hover:scale-[1.01]">
                <img
                  loading="lazy"
                  decoding="async"
                  src={founder.image}
                  alt={`${founder.name}, ${founder.role}`}
                  width={624}
                  height={780}
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="mt-6 text-lg leading-tight font-bold text-black sm:text-xl md:text-2xl">
                {founder.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-black/60">
                {founder.role}
              </p>
              {bios[founder.slug] && (
                <p className="mt-4 max-w-md text-sm leading-relaxed font-medium text-black/70 sm:text-base">
                  {bios[founder.slug]}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
