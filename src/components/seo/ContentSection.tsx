import React from 'react';

/** A titled content block used by the neighbourhood and district pages. */
export default function ContentSection({
  id,
  title,
  children,
  width = 'max-w-4xl',
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  width?: 'max-w-4xl' | 'max-w-6xl';
}) {
  return (
    <section
      id={id}
      className={`mx-auto ${width} px-6 py-10 sm:py-12`}
      aria-labelledby={`${id}-title`}
    >
      <h2
        id={`${id}-title`}
        className="mb-4 text-2xl font-bold tracking-tight text-black sm:text-3xl"
      >
        {title}
      </h2>
      <div className="space-y-4 text-base leading-relaxed text-black/70">
        {children}
      </div>
    </section>
  );
}
