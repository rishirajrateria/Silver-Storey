'use client';

import React, { useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { PRESETS, type RangeKey } from '@/lib/analytics/range';

/** The ranges offered as one-tap buttons; every range is in the menu. */
const QUICK: RangeKey[] = ['today', 'yesterday', '7d', '30d', 'this-month'];
const SHORT: Partial<Record<RangeKey, string>> = {
  today: 'Today',
  yesterday: 'Yesterday',
  '7d': '7 days',
  '30d': '30 days',
  'this-month': 'This month',
};

/**
 * Dashboard date-range control: quick buttons for the common ranges, a menu
 * with every preset, and a From/To picker for a custom range. The choice
 * lives in the URL (?range=…&from=…&to=…), so it survives refreshes and can
 * be bookmarked or shared.
 */
export default function RangeFilter({
  current,
  fromDate,
  toDate,
  today,
}: {
  current: RangeKey;
  fromDate: string;
  toDate: string;
  /** Today's date in India, YYYY-MM-DD; the latest date the picker allows. */
  today: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [showCustom, setShowCustom] = useState(current === 'custom');
  const [from, setFrom] = useState(fromDate);
  const [to, setTo] = useState(toDate);

  function go(range: RangeKey, custom?: { from: string; to: string }) {
    const next = new URLSearchParams(params.toString());
    next.set('range', range);
    next.delete('from');
    next.delete('to');
    if (custom) {
      next.set('from', custom.from);
      next.set('to', custom.to);
    }
    router.push(`${pathname}?${next.toString()}`);
  }

  function onMenu(value: string) {
    if (value === 'custom') {
      setShowCustom(true);
      return;
    }
    setShowCustom(false);
    go(value as RangeKey);
  }

  const customValid = Boolean(from && to && from <= to && to <= today);

  return (
    <div className="flex flex-col items-stretch gap-2 sm:items-end">
      <div className="flex flex-wrap items-center gap-2">
        <div
          className="hidden rounded-full border border-black/15 bg-white p-1 sm:inline-flex"
          role="group"
          aria-label="Quick date ranges"
        >
          {QUICK.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setShowCustom(false);
                go(key);
              }}
              aria-pressed={current === key}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                current === key
                  ? 'bg-black text-white'
                  : 'text-black/60 hover:text-black'
              }`}
            >
              {SHORT[key]}
            </button>
          ))}
        </div>
        <label className="sr-only" htmlFor="range-menu">
          Date range
        </label>
        <select
          id="range-menu"
          value={showCustom ? 'custom' : current}
          onChange={(e) => onMenu(e.target.value)}
          className="rounded-full border border-black/15 bg-white px-3.5 py-2 text-sm font-medium text-black"
        >
          <optgroup label="Rolling">
            {PRESETS.filter((p) => p.group === 'quick').map((p) => (
              <option key={p.key} value={p.key}>
                {p.label}
              </option>
            ))}
          </optgroup>
          <optgroup label="Calendar">
            {PRESETS.filter((p) => p.group === 'calendar').map((p) => (
              <option key={p.key} value={p.key}>
                {p.label}
              </option>
            ))}
          </optgroup>
          <option value="custom">Custom dates…</option>
        </select>
      </div>

      {showCustom && (
        <form
          className="flex flex-wrap items-end gap-2 rounded-xl border border-black/10 bg-white p-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (customValid) go('custom', { from, to });
          }}
        >
          <label className="flex flex-col text-xs text-black/60">
            From
            <input
              type="date"
              value={from}
              max={to || today}
              onChange={(e) => setFrom(e.target.value)}
              className="mt-1 rounded-lg border border-black/15 px-2 py-1.5 text-sm text-black"
              required
            />
          </label>
          <label className="flex flex-col text-xs text-black/60">
            To
            <input
              type="date"
              value={to}
              min={from}
              max={today}
              onChange={(e) => setTo(e.target.value)}
              className="mt-1 rounded-lg border border-black/15 px-2 py-1.5 text-sm text-black"
              required
            />
          </label>
          <button
            type="submit"
            disabled={!customValid}
            className="rounded-full bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
          >
            Apply
          </button>
        </form>
      )}
    </div>
  );
}
