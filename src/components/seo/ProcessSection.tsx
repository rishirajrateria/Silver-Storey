import React from 'react';
import { PROCESS_STEPS } from '@/lib/seo/process';

/** The six-step process, one markup for every location page. */
export default function ProcessSection({
  title,
  id = 'process',
}: {
  title: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className="mx-auto max-w-6xl px-6 py-14 sm:py-20"
      aria-labelledby={`${id}-title`}
    >
      <h2
        id={`${id}-title`}
        className="mb-8 text-2xl font-bold tracking-tight text-black sm:text-3xl"
      >
        {title}
      </h2>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROCESS_STEPS.map((st, i) => (
          <li key={st.name} className="glass-panel rounded-xl p-6">
            <span className="mb-2 block text-xs font-semibold tracking-[0.2em] text-[#6b1a1a]">
              STEP {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="mb-2 text-lg font-bold text-black">{st.name}</h3>
            <p className="text-sm text-black/65">{st.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
