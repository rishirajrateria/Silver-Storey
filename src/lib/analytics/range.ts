/**
 * Date-range handling for the analytics dashboard. Pure and unit tested.
 *
 * Every calendar boundary (today, this week, this month…) is drawn in India
 * Standard Time, UTC+5:30 with no daylight saving, because the studio and
 * almost all of its visitors are in Kolkata. A visit at 1 a.m. in Kolkata
 * belongs to that Kolkata day, not to the previous UTC day.
 */

const DAY_MS = 86_400_000;
/** India Standard Time is a fixed UTC+5:30. */
export const IST_OFFSET_MS = 330 * 60_000;
/** Custom ranges longer than this are shortened from the start. */
export const MAX_CUSTOM_DAYS = 366;

export const PRESETS = [
  { key: 'today', label: 'Today', group: 'quick' },
  { key: 'yesterday', label: 'Yesterday', group: 'quick' },
  { key: '7d', label: 'Last 7 days', group: 'quick' },
  { key: '30d', label: 'Last 30 days', group: 'quick' },
  { key: '90d', label: 'Last 90 days', group: 'quick' },
  { key: 'this-week', label: 'This week', group: 'calendar' },
  { key: 'last-week', label: 'Last week', group: 'calendar' },
  { key: 'this-month', label: 'This month', group: 'calendar' },
  { key: 'last-month', label: 'Last month', group: 'calendar' },
  { key: 'this-year', label: 'This year', group: 'calendar' },
  { key: 'last-year', label: 'Last year', group: 'calendar' },
] as const;

export type PresetKey = (typeof PRESETS)[number]['key'];
export type RangeKey = PresetKey | 'custom';
export type Granularity = 'hour' | 'day';

export interface RangeInput {
  range?: string;
  /** Custom range start, YYYY-MM-DD (India date). */
  from?: string;
  /** Custom range end, YYYY-MM-DD (India date), inclusive. */
  to?: string;
}

export interface Period {
  key: RangeKey;
  /** Short name of the range, e.g. "This month". */
  label: string;
  /** The dates covered, e.g. "1 Dec – 23 Dec 2026". */
  dates: string;
  /** What the change figures compare against, e.g. "vs last month, same days". */
  comparison: string;
  from: Date;
  to: Date;
  /** The matching earlier window, for comparison. */
  previousFrom: Date;
  previousTo: Date;
  /** First and last India date in the window, YYYY-MM-DD. */
  fromDate: string;
  toDate: string;
  /** Number of India calendar days the window touches. */
  days: number;
  /** Hourly buckets for a single day, daily otherwise. */
  granularity: Granularity;
}

/* ── India wall-clock helpers ───────────────────────────────────────────── */

interface Wall {
  y: number;
  m: number; // 0-11
  d: number;
  h: number;
  dow: number; // 0 = Sunday
}

function wall(instant: Date): Wall {
  const t = new Date(instant.getTime() + IST_OFFSET_MS);
  return {
    y: t.getUTCFullYear(),
    m: t.getUTCMonth(),
    d: t.getUTCDate(),
    h: t.getUTCHours(),
    dow: t.getUTCDay(),
  };
}

/** The instant an India calendar day begins. Month and day may overflow. */
function istMidnight(y: number, m: number, d: number): Date {
  return new Date(Date.UTC(y, m, d) - IST_OFFSET_MS);
}

/** India date of an instant, YYYY-MM-DD. */
export function istDate(instant: Date): string {
  return new Date(instant.getTime() + IST_OFFSET_MS).toISOString().slice(0, 10);
}

function parseDate(value: string | undefined): Date | null {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y, m, d] = value.split('-').map(Number);
  const start = istMidnight(y, m - 1, d);
  // Reject impossible dates such as 2026-02-31, which Date would roll over.
  return istDate(start) === value ? start : null;
}

const shift = (date: Date, ms: number) => new Date(date.getTime() + ms);

function daysTouched(from: Date, to: Date): number {
  const a = parseDate(istDate(from))!;
  const b = parseDate(istDate(to))!;
  return Math.round((b.getTime() - a.getTime()) / DAY_MS) + 1;
}

function formatDates(from: Date, to: Date): string {
  const fmt = (date: Date, withYear: boolean) =>
    new Date(date.getTime() + IST_OFFSET_MS).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      ...(withYear ? { year: 'numeric' } : {}),
      timeZone: 'UTC',
    });
  const a = istDate(from);
  const b = istDate(to);
  if (a === b) return fmt(from, true);
  const sameYear = a.slice(0, 4) === b.slice(0, 4);
  return `${fmt(from, !sameYear)} – ${fmt(to, true)}`;
}

/* ── Range resolution ───────────────────────────────────────────────────── */

/** Maps a query-string value to a supported key; old links (?range=7) still work. */
export function parseRangeKey(value: string | undefined): RangeKey {
  if (value === 'custom') return 'custom';
  const legacy: Record<string, PresetKey> = {
    '7': '7d',
    '30': '30d',
    '90': '90d',
  };
  if (value && legacy[value]) return legacy[value];
  return PRESETS.some((p) => p.key === value) ? (value as PresetKey) : '30d';
}

/**
 * Builds the window for a range and the earlier window it is compared with.
 * Rolling and custom ranges compare with the equally long window just before
 * them; calendar ranges compare with the previous week, month or year, cut to
 * the same number of elapsed days while the current one is still running.
 */
export function resolveRange(
  input: RangeInput,
  now: Date = new Date(),
): Period {
  let key = parseRangeKey(input.range);
  const today = wall(now);
  const todayStart = istMidnight(today.y, today.m, today.d);
  const mondayOffset = (today.dow + 6) % 7;
  const weekStart = shift(todayStart, -mondayOffset * DAY_MS);
  const monthStart = istMidnight(today.y, today.m, 1);
  const yearStart = istMidnight(today.y, 0, 1);

  let from: Date;
  let to: Date;
  let previousFrom: Date;
  let previousTo: Date;
  let comparison: string;

  // Previous window of the same length, ending just before `from`.
  const before = () => {
    const length = to.getTime() - from.getTime();
    previousTo = shift(from, -1);
    previousFrom = shift(previousTo, -length);
  };
  // Previous calendar unit starting at `start`, cut to the elapsed length
  // and never running into the current window.
  const sameElapsed = (start: Date) => {
    previousFrom = start;
    const capped = shift(start, to.getTime() - from.getTime());
    const limit = shift(from, -1);
    previousTo = capped < limit ? capped : limit;
  };

  if (key === 'custom') {
    const a = parseDate(input.from);
    const b = parseDate(input.to);
    if (!a || !b) key = '30d';
  }

  switch (key) {
    case 'today':
      from = todayStart;
      to = now;
      previousFrom = shift(from, -DAY_MS);
      previousTo = shift(to, -DAY_MS);
      comparison = 'vs same time yesterday';
      break;
    case 'yesterday':
      from = shift(todayStart, -DAY_MS);
      to = shift(todayStart, -1);
      previousFrom = shift(from, -DAY_MS);
      previousTo = shift(to, -DAY_MS);
      comparison = 'vs the day before';
      break;
    case 'this-week':
      from = weekStart;
      to = now;
      previousFrom = shift(from, -7 * DAY_MS);
      previousTo = shift(to, -7 * DAY_MS);
      comparison = 'vs last week, same days';
      break;
    case 'last-week':
      from = shift(weekStart, -7 * DAY_MS);
      to = shift(weekStart, -1);
      previousFrom = shift(from, -7 * DAY_MS);
      previousTo = shift(to, -7 * DAY_MS);
      comparison = 'vs the week before';
      break;
    case 'this-month':
      from = monthStart;
      to = now;
      sameElapsed(istMidnight(today.y, today.m - 1, 1));
      comparison = 'vs last month, same days';
      break;
    case 'last-month':
      from = istMidnight(today.y, today.m - 1, 1);
      to = shift(monthStart, -1);
      previousFrom = istMidnight(today.y, today.m - 2, 1);
      previousTo = shift(from, -1);
      comparison = 'vs the month before';
      break;
    case 'this-year':
      from = yearStart;
      to = now;
      sameElapsed(istMidnight(today.y - 1, 0, 1));
      comparison = 'vs last year, same days';
      break;
    case 'last-year':
      from = istMidnight(today.y - 1, 0, 1);
      to = shift(yearStart, -1);
      previousFrom = istMidnight(today.y - 2, 0, 1);
      previousTo = shift(from, -1);
      comparison = 'vs the year before';
      break;
    case 'custom': {
      let a = parseDate(input.from)!;
      let b = parseDate(input.to)!;
      if (a > b) [a, b] = [b, a];
      if (a > todayStart) a = todayStart;
      const endOfB = shift(b, DAY_MS - 1);
      to = endOfB < now ? endOfB : now;
      const earliest = shift(
        parseDate(istDate(to))!,
        -(MAX_CUSTOM_DAYS - 1) * DAY_MS,
      );
      from = a < earliest ? earliest : a;
      before();
      comparison = `vs previous ${daysTouched(from, to)} days`;
      break;
    }
    default: {
      // Rolling 7, 30 or 90 days ending now.
      const n = Number(key.replace('d', ''));
      from = shift(todayStart, -(n - 1) * DAY_MS);
      to = now;
      before();
      comparison = `vs previous ${n} days`;
    }
  }

  const days = daysTouched(from!, to!);
  return {
    key,
    label:
      key === 'custom'
        ? 'Custom range'
        : PRESETS.find((p) => p.key === key)!.label,
    dates: formatDates(from!, to!),
    comparison: comparison!,
    from: from!,
    to: to!,
    previousFrom: previousFrom!,
    previousTo: previousTo!,
    fromDate: istDate(from!),
    toDate: istDate(to!),
    days,
    granularity: days === 1 ? 'hour' : 'day',
  };
}

/* ── Buckets ────────────────────────────────────────────────────────────── */

/** The bucket an instant falls into: YYYY-MM-DD, or YYYY-MM-DDTHH for hours. */
export function bucketKey(instant: Date, granularity: Granularity): string {
  if (granularity === 'day') return istDate(instant);
  const w = wall(instant);
  return `${istDate(instant)}T${String(w.h).padStart(2, '0')}`;
}

/** Every bucket in the window, in order, so gaps render as zero. */
export function bucketKeys(period: Period): string[] {
  const keys: string[] = [];
  if (period.granularity === 'hour') {
    const lastHour = wall(period.to).h;
    for (let h = 0; h <= lastHour; h++)
      keys.push(`${period.fromDate}T${String(h).padStart(2, '0')}`);
    return keys;
  }
  let cursor = parseDate(period.fromDate)!;
  const end = parseDate(period.toDate)!;
  while (cursor <= end) {
    keys.push(istDate(cursor));
    cursor = shift(cursor, DAY_MS);
  }
  return keys;
}

/** Percentage change, guarding the divide-by-zero case. */
export function percentChange(
  current: number,
  previous: number,
): number | null {
  if (previous === 0) return current === 0 ? 0 : null;
  return ((current - previous) / previous) * 100;
}
