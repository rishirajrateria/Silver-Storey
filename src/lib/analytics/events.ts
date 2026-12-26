/**
 * Contact actions counted on the public site. Pure, and shared by the browser
 * tracker and the /api/track endpoint.
 */

export const CONTACT_KINDS = ['whatsapp', 'call', 'copy'] as const;
export type ContactKind = (typeof CONTACT_KINDS)[number];

export const CONTACT_LABELS: Record<ContactKind, string> = {
  whatsapp: 'WhatsApp click',
  call: 'Call click',
  copy: 'Number copied',
};

export function parseContactKind(value: unknown): ContactKind | null {
  return CONTACT_KINDS.find((kind) => kind === value) ?? null;
}

/** Which contact action following this link is, if any. */
export function kindForHref(href: string): ContactKind | null {
  if (/^tel:/i.test(href)) return 'call';
  if (
    /^(whatsapp:|https?:\/\/(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)\/)/i.test(
      href,
    )
  )
    return 'whatsapp';
  return null;
}

/**
 * True when copied text holds the studio's ten-digit number, however it was
 * spaced or prefixed.
 */
export function containsPhoneNumber(text: string, phone: string): boolean {
  const national = phone.replace(/\D/g, '').slice(-10);
  if (national.length < 10) return false;
  return text.replace(/[\s\-().]/g, '').includes(national);
}
