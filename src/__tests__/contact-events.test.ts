import { describe, expect, it } from 'vitest';
import {
  containsPhoneNumber,
  kindForHref,
  parseContactKind,
} from '@/lib/analytics/events';
import { SITE } from '@/lib/seo/site';

describe('contact events', () => {
  it('recognises the site’s own call and WhatsApp links', () => {
    expect(kindForHref(`tel:${SITE.phoneE164}`)).toBe('call');
    expect(kindForHref(SITE.whatsapp)).toBe('whatsapp');
    expect(kindForHref('/contact')).toBeNull();
    expect(kindForHref('https://example.com/wa.me/1')).toBeNull();
    expect(kindForHref('mailto:care@silverstorey.com')).toBeNull();
  });

  it('counts a copy only when the whole number is in the copied text', () => {
    const phone = '+918336917221';
    expect(containsPhoneNumber('+91 83369 17221', phone)).toBe(true);
    expect(containsPhoneNumber('Call 83369-17221 today', phone)).toBe(true);
    expect(containsPhoneNumber('8336917221', phone)).toBe(true);
    expect(containsPhoneNumber('83369', phone)).toBe(false);
    expect(containsPhoneNumber('Kolkata 700105', phone)).toBe(false);
  });

  it('accepts only the three known kinds', () => {
    expect(parseContactKind('copy')).toBe('copy');
    expect(parseContactKind('email')).toBeNull();
    expect(parseContactKind(undefined)).toBeNull();
  });
});
