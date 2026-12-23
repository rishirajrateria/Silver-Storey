import type { KolkataServiceContent } from './kolkata/types';
import { KOLKATA_SERVICE_BY_SLUG } from './kolkata';
import { SILIGURI_SERVICE_BY_SLUG } from './siliguri';
import type { ServiceCitySlug } from './index';

/** City-specific content for a service, keyed by city then service slug. */
export const SERVICE_CONTENT_BY_CITY: Record<
  ServiceCitySlug,
  Record<string, KolkataServiceContent>
> = {
  kolkata: KOLKATA_SERVICE_BY_SLUG,
  siliguri: SILIGURI_SERVICE_BY_SLUG,
};

export function serviceCityContent(
  city: string,
  serviceSlug: string,
): KolkataServiceContent | undefined {
  return (
    SERVICE_CONTENT_BY_CITY as Record<
      string,
      Record<string, KolkataServiceContent> | undefined
    >
  )[city]?.[serviceSlug];
}
