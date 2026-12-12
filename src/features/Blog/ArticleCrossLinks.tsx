import React from 'react';
import LinkGrid from '@/components/seo/LinkGrid';
import type { ServiceData } from '@/lib/services';
import {
  servicePath,
  serviceKolkataPath,
  serviceSiliguriPath,
} from '@/lib/services';
import type { CityData } from '@/lib/locations';
import { cityPath } from '@/lib/locations';
import { formatINR } from '@/lib/locations/content';
import type { NeighbourhoodData } from '@/lib/locations/neighbourhoods';
import { neighbourhoodPath } from '@/lib/locations/neighbourhoods';

function columnsFor(count: number): 2 | 3 | 4 {
  return count > 3 ? 4 : count === 1 ? 2 : 3;
}

/**
 * The bridge from a guide to the pages that sell: the services it discusses
 * and the city landing pages for the places it names. Rendered on the server
 * so the links are in the HTML a crawler reads, and skipped entirely when the
 * matcher found nothing rather than padded with unrelated pages.
 */
export default function ArticleCrossLinks({
  services,
  cities,
  neighbourhoods = [],
  neighbourhoodsMentioned = true,
}: {
  services: ServiceData[];
  cities: CityData[];
  neighbourhoods?: NeighbourhoodData[];
  /** False when some neighbourhoods are there by topic, not named in the text. */
  neighbourhoodsMentioned?: boolean;
}) {
  if (!services.length && !cities.length && !neighbourhoods.length) return null;
  return (
    <>
      {services.length > 0 && (
        <LinkGrid
          id="related-services"
          title="Related services"
          description="What the studio designs and delivers for the rooms and homes this guide covers, with starting prices."
          columns={columnsFor(services.length)}
          items={services.map((s) => ({
            name: s.name,
            path: servicePath(s),
            meta: s.startingPriceINR
              ? `from ${formatINR(s.startingPriceINR)}`
              : undefined,
          }))}
        />
      )}
      {services.length > 0 && (
        <LinkGrid
          id="related-kolkata-services"
          title="The same services in Kolkata"
          description="Each service has a Kolkata page covering the briefs, specification and questions particular to Kolkata homes."
          columns={columnsFor(services.length)}
          items={services.map((s) => ({
            name: `${s.shortName} in Kolkata`,
            path: serviceKolkataPath(s),
          }))}
        />
      )}
      {services.length > 0 && cities.some((c) => c.slug === 'siliguri') && (
        <LinkGrid
          id="related-siliguri-services"
          title="The same services in Siliguri"
          description="Each service has a Siliguri page covering the briefs, specification and questions particular to Siliguri homes, served from Kolkata."
          columns={columnsFor(services.length)}
          items={services.map((s) => ({
            name: `${s.shortName} in Siliguri`,
            path: serviceSiliguriPath(s),
          }))}
        />
      )}
      {cities.length > 0 && (
        <LinkGrid
          id="related-cities"
          title="Cities and towns this guide mentions"
          columns={columnsFor(cities.length)}
          items={cities.map((c) => ({
            name: `Interior Designers in ${c.name}`,
            path: cityPath(c),
          }))}
        />
      )}
      {neighbourhoods.length > 0 && (
        <LinkGrid
          id="related-neighbourhoods"
          title={
            neighbourhoodsMentioned
              ? 'Neighbourhoods this guide mentions'
              : `${neighbourhoods[0].city === 'siliguri' ? 'Siliguri' : 'Kolkata'} neighbourhood guides`
          }
          description={`Housing types, access notes and local questions for individual ${neighbourhoods[0].city === 'siliguri' ? 'Siliguri' : 'Kolkata'} neighbourhoods.`}
          columns={columnsFor(neighbourhoods.length)}
          items={neighbourhoods.map((n) => ({
            name: `Interior Designers in ${n.name}`,
            path: neighbourhoodPath(n),
          }))}
        />
      )}
    </>
  );
}
