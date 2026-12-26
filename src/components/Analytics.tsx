'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { SITE } from '@/lib/seo/site';
import {
  containsPhoneNumber,
  kindForHref,
  type ContactKind,
} from '@/lib/analytics/events';

/** Posts to /api/track without ever blocking or breaking the page. */
function beacon(data: Record<string, unknown>) {
  const payload = JSON.stringify(data);
  try {
    const blob = new Blob([payload], { type: 'application/json' });
    // sendBeacon survives the page being closed mid-request.
    if (navigator.sendBeacon?.('/api/track', blob)) return;
  } catch {
    // fall through to fetch
  }
  void fetch('/api/track', {
    method: 'POST',
    body: payload,
    headers: { 'Content-Type': 'application/json' },
    keepalive: true,
  }).catch(() => {});
}

/**
 * First-party page-view and contact-click tracker. No cookies and no local storage, so it needs
 * no consent banner. Fires once per path change and never blocks rendering.
 */
export default function Analytics() {
  const pathname = usePathname();
  const lastSent = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname) return;
    // Guard against React re-running the effect for the same path.
    if (lastSent.current === pathname) return;
    lastSent.current = pathname;

    // Never record admin activity as site traffic.
    if (pathname.startsWith('/admin')) return;

    const send = () =>
      beacon({ path: pathname, referrer: document.referrer || undefined });

    // Yield to the browser so tracking never competes with rendering.
    const idle = (
      window as Window &
        typeof globalThis & {
          requestIdleCallback?: (
            cb: () => void,
            opts?: { timeout: number },
          ) => number;
          cancelIdleCallback?: (id: number) => void;
        }
    ).requestIdleCallback;

    if (typeof idle === 'function') {
      const id = idle(send, { timeout: 2000 });
      return () => {
        (
          window as Window & { cancelIdleCallback?: (id: number) => void }
        ).cancelIdleCallback?.(id);
      };
    }

    const timer = window.setTimeout(send, 400);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  // WhatsApp and call buttons, and copying the phone number. Listened for on
  // the whole document so every button counts, including ones added later.
  useEffect(() => {
    const recent = new Map<ContactKind, number>();
    const record = (kind: ContactKind) => {
      const path = window.location.pathname;
      if (path.startsWith('/admin')) return;
      // A double tap is one action.
      const now = Date.now();
      if (now - (recent.get(kind) ?? 0) < 3000) return;
      recent.set(kind, now);
      beacon({ event: kind, path });
    };
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href]');
      const kind = link && kindForHref(link.getAttribute('href') ?? '');
      if (kind) record(kind);
    };
    const onCopy = () => {
      const text = window.getSelection()?.toString() ?? '';
      if (containsPhoneNumber(text, SITE.phoneE164)) record('copy');
    };
    document.addEventListener('click', onClick, true);
    document.addEventListener('copy', onCopy);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('copy', onCopy);
    };
  }, []);

  return null;
}
