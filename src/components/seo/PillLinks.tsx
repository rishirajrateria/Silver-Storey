import React from 'react';
import Link from 'next/link';

export type PillItem = { name: string; path?: string };

/**
 * A wrapped row of pills: dark and linked where a page exists, plain where
 * the name is only a reference point.
 */
export default function PillLinks({
  items,
  label,
}: {
  items: PillItem[];
  /** Accessible name for the list. */
  label?: string;
}) {
  if (!items.length) return null;
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {items.map((it) => (
        <li key={`${it.name}:${it.path ?? ''}`}>
          {it.path ? (
            <Link
              href={it.path}
              className="inline-block rounded-full bg-black px-4 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-80 sm:text-sm"
            >
              {it.name}
            </Link>
          ) : (
            <span className="glass-panel inline-block rounded-full px-4 py-1.5 text-xs font-medium text-black/80 sm:text-sm">
              {it.name}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
