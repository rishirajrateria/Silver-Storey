import type { CityData, StateData } from './types';

type Node = Record<string, unknown>;

/**
 * A city or town as an areaServed node, contained in its district
 * (AdministrativeArea) and in West Bengal. The shared placeNode helper only
 * nests the state, so the district level is built here.
 */
export function cityAreaServed(city: CityData, state: StateData): Node {
  const stateNode: Node = {
    '@type': 'State',
    name: state.name,
    containedInPlace: { '@type': 'Country', name: 'India' },
  };
  return {
    '@type': 'City',
    name: city.name,
    containedInPlace: city.district
      ? {
          '@type': 'AdministrativeArea',
          name: `${city.district} district`,
          containedInPlace: stateNode,
        }
      : stateNode,
    ...(city.geo
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: city.geo.lat,
            longitude: city.geo.lng,
          },
        }
      : {}),
  };
}
