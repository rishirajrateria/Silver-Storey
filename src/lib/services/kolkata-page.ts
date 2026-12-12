import type { FAQ } from '@/lib/seo/schema';
import { formatINR } from '@/lib/locations/content';
import type { ServiceData } from './index';
import type { KolkataServiceContent } from './kolkata';

const tokens = (s: string) =>
  new Set(
    s
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2),
  );

function similar(a: string, b: string): boolean {
  const x = tokens(a);
  const y = tokens(b);
  if (!x.size || !y.size) return false;
  let inter = 0;
  for (const w of x) if (y.has(w)) inter++;
  return inter / (x.size + y.size - inter) >= 0.6;
}

/**
 * The five Kolkata questions first, then the service's own FAQs that do not
 * repeat one of them (same question, or a near-identical wording). The
 * service's generic "cost in India" style questions are left out: the
 * Kolkata page has its own price block.
 */
export function kolkataServiceFaqs(
  service: ServiceData,
  content: KolkataServiceContent,
): FAQ[] {
  const out: FAQ[] = [...content.faqs];
  for (const f of service.faqs) {
    if (/\bin india\b/i.test(f.question)) continue;
    if (out.some((o) => similar(o.question, f.question))) continue;
    out.push(f);
  }
  return out;
}

/** "From ₹1.4 L" style label; commercial work is priced per sq ft. */
export function startingPriceLabel(service: ServiceData): string | undefined {
  if (!service.startingPriceINR) return undefined;
  return service.category === 'commercial'
    ? `₹${service.startingPriceINR.toLocaleString('en-IN')} per sq ft`
    : formatINR(service.startingPriceINR);
}

/** The typical range label, from the service's own data. */
export function priceRangeLabel(service: ServiceData): string | undefined {
  if (!service.typicalRangeINR) return undefined;
  const [lo, hi] = service.typicalRangeINR;
  return service.category === 'commercial'
    ? `₹${lo.toLocaleString('en-IN')} – ₹${hi.toLocaleString('en-IN')} per sq ft`
    : `${formatINR(lo)} – ${formatINR(hi)}`;
}
