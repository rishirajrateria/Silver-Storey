import 'server-only';
import { prisma, safeQuery } from '@/lib/db/client';
import { CONTACT_KINDS, parseContactKind, type ContactKind } from './events';
import { percentChange, resolveRange } from './range';
import type { Kpi } from './queries';

export interface ContactPageRow {
  path: string;
  whatsapp: number;
  call: number;
  copy: number;
  total: number;
}

export interface ContactClickRow {
  id: string;
  kind: ContactKind;
  path: string;
  device: string;
  createdAt: Date;
  /** Pages the same visitor opened that day up to the click, oldest first. */
  journey: string[];
}

export interface ContactActivity {
  kpis: Kpi[];
  pages: ContactPageRow[];
  recent: ContactClickRow[];
}

const TILE_LABELS: Record<ContactKind, string> = {
  whatsapp: 'WhatsApp clicks',
  call: 'Call clicks',
  copy: 'Number copies',
};

const RECENT_LIMIT = 30;
const JOURNEY_LIMIT = 8;

function tiles(
  current: Record<ContactKind, number>,
  previous: Record<ContactKind, number>,
): Kpi[] {
  return CONTACT_KINDS.map((kind) => ({
    label: TILE_LABELS[kind],
    value: current[kind],
    previous: previous[kind],
    change: percentChange(current[kind], previous[kind]),
    format: 'number' as const,
  }));
}

const empty = (): Record<ContactKind, number> => ({
  whatsapp: 0,
  call: 0,
  copy: 0,
});

async function countByKind(from: Date, to: Date) {
  const rows = await prisma.contactClick.groupBy({
    by: ['kind'],
    where: { createdAt: { gte: from, lte: to } },
    _count: { kind: true },
  });
  const counts = empty();
  for (const row of rows) {
    const kind = parseContactKind(row.kind);
    if (kind) counts[kind] = row._count.kind;
  }
  return counts;
}

export async function getContactActivity(
  range?: string,
  from?: string,
  to?: string,
): Promise<ContactActivity> {
  const period = resolveRange({ range, from, to });
  const where = { createdAt: { gte: period.from, lte: period.to } };

  return safeQuery<ContactActivity>(
    async () => {
      const [current, previous, byPage, clicks] = await Promise.all([
        countByKind(period.from, period.to),
        countByKind(period.previousFrom, period.previousTo),
        prisma.contactClick.groupBy({
          by: ['path', 'kind'],
          where,
          _count: { kind: true },
        }),
        prisma.contactClick.findMany({
          where,
          orderBy: { createdAt: 'desc' },
          take: RECENT_LIMIT,
        }),
      ]);

      const pages = new Map<string, ContactPageRow>();
      for (const row of byPage) {
        const kind = parseContactKind(row.kind);
        if (!kind) continue;
        const page = pages.get(row.path) ?? {
          path: row.path,
          ...empty(),
          total: 0,
        };
        page[kind] += row._count.kind;
        page.total += row._count.kind;
        pages.set(row.path, page);
      }

      // The visitor hash changes daily, so matching it only ever joins visits
      // from the same day.
      const views = clicks.length
        ? await prisma.pageView.findMany({
            where: {
              visitorHash: { in: clicks.map((c) => c.visitorHash) },
              createdAt: { lte: period.to },
            },
            orderBy: { createdAt: 'asc' },
            select: { visitorHash: true, path: true, createdAt: true },
          })
        : [];

      const recent = clicks.flatMap((click) => {
        const kind = parseContactKind(click.kind);
        if (!kind) return [];
        const journey = views
          .filter(
            (v) =>
              v.visitorHash === click.visitorHash &&
              v.createdAt <= click.createdAt,
          )
          .map((v) => v.path)
          // A refresh is not a new step.
          .filter((path, i, all) => path !== all[i - 1])
          .slice(-JOURNEY_LIMIT);
        return [{ ...click, kind, journey }];
      });

      return {
        kpis: tiles(current, previous),
        pages: [...pages.values()]
          .sort((a, b) => b.total - a.total || a.path.localeCompare(b.path))
          .slice(0, 50),
        recent,
      };
    },
    { kpis: tiles(empty(), empty()), pages: [], recent: [] },
    'getContactActivity',
  );
}
