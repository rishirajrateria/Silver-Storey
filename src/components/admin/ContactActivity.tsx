import React from 'react';
import { Card } from '@/components/admin/ui';
import StatTile from '@/components/admin/charts/StatTile';
import type { ContactActivity as Activity } from '@/lib/analytics/contact-queries';
import { CONTACT_LABELS } from '@/lib/analytics/events';

const when = (date: Date) =>
  date.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  });

function PageLink({ path }: { path: string }) {
  return (
    <a
      href={path}
      target="_blank"
      rel="noreferrer"
      className="break-all underline-offset-2 hover:underline"
    >
      {path === '/' ? 'Home page' : path}
    </a>
  );
}

/** WhatsApp, call and copied-number counts, and the pages behind them. */
export default function ContactActivity({
  data,
  comparison,
}: {
  data: Activity;
  comparison: string;
}) {
  return (
    <section aria-labelledby="contact-activity" className="mb-8">
      <h2 id="contact-activity" className="mb-3 text-lg font-bold text-black">
        WhatsApp, calls and copied number
      </h2>
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {data.kpis.map((kpi) => (
          <StatTile key={kpi.label} kpi={kpi} comparison={comparison} />
        ))}
      </div>

      <Card className="mb-6">
        <h3 className="mb-1 font-bold text-black">
          Pages where people contacted you
        </h3>
        <p className="mb-4 text-sm text-black/50">
          The page that was open when the button was pressed or the number
          copied.
        </p>
        {data.pages.length === 0 ? (
          <p className="py-4 text-sm text-black/40">No contact clicks yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[28rem] text-left text-sm">
              <thead className="text-black/50">
                <tr>
                  <th scope="col" className="py-2 pr-4 font-medium">
                    Page
                  </th>
                  <th scope="col" className="px-3 py-2 text-right font-medium">
                    WhatsApp
                  </th>
                  <th scope="col" className="px-3 py-2 text-right font-medium">
                    Call
                  </th>
                  <th scope="col" className="py-2 pl-3 text-right font-medium">
                    Copied
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 text-black tabular-nums">
                {data.pages.map((page) => (
                  <tr key={page.path}>
                    <td className="py-2 pr-4">
                      <PageLink path={page.path} />
                    </td>
                    <td className="px-3 py-2 text-right">{page.whatsapp}</td>
                    <td className="px-3 py-2 text-right">{page.call}</td>
                    <td className="py-2 pl-3 text-right">{page.copy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card>
        <h3 className="mb-1 font-bold text-black">Latest contact clicks</h3>
        <p className="mb-4 text-sm text-black/50">
          Each one with the pages that visitor opened beforehand, the same day.
          India time. Visitors are anonymous: no names or numbers are collected.
        </p>
        {data.recent.length === 0 ? (
          <p className="py-4 text-sm text-black/40">No contact clicks yet.</p>
        ) : (
          <ul className="divide-y divide-black/10">
            {data.recent.map((click) => (
              <li key={click.id} className="py-3 text-sm">
                <p className="text-black">
                  <span className="font-semibold">
                    {CONTACT_LABELS[click.kind]}
                  </span>{' '}
                  <span className="text-black/50">
                    · {when(click.createdAt)} · {click.device} · on{' '}
                  </span>
                  <PageLink path={click.path} />
                </p>
                {click.journey.length > 0 && (
                  <p className="mt-1 break-all text-black/50">
                    Visited: {click.journey.join(' → ')}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </section>
  );
}
