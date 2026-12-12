import type { KolkataServiceContent } from '../kolkata/types';
import { SILIGURI_SERVICES_A } from './data/a';
import { SILIGURI_SERVICES_B } from './data/b';
import { SILIGURI_SERVICES_C } from './data/c';

export const SILIGURI_SERVICE_CONTENT: KolkataServiceContent[] = [
  ...SILIGURI_SERVICES_A,
  ...SILIGURI_SERVICES_B,
  ...SILIGURI_SERVICES_C,
];

export const SILIGURI_SERVICE_BY_SLUG: Record<string, KolkataServiceContent> =
  Object.fromEntries(SILIGURI_SERVICE_CONTENT.map((c) => [c.slug, c]));
