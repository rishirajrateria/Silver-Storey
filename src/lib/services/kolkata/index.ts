import type { KolkataServiceContent } from './types';
import { KOLKATA_SERVICES_A } from './data/a';
import { KOLKATA_SERVICES_B } from './data/b';
import { KOLKATA_SERVICES_C } from './data/c';

export type { KolkataServiceContent } from './types';

export const KOLKATA_SERVICE_CONTENT: KolkataServiceContent[] = [
  ...KOLKATA_SERVICES_A,
  ...KOLKATA_SERVICES_B,
  ...KOLKATA_SERVICES_C,
];

export const KOLKATA_SERVICE_BY_SLUG: Record<string, KolkataServiceContent> =
  Object.fromEntries(KOLKATA_SERVICE_CONTENT.map((c) => [c.slug, c]));
