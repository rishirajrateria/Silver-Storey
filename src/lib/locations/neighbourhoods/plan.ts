import type { KolkataZone } from './types';

export interface PlannedNeighbourhood {
  slug: string;
  name: string;
  zone: KolkataZone;
  /** Which data file holds the entry. */
  batch: string;
}

const p = (
  batch: string,
  zone: KolkataZone,
  entries: [slug: string, name: string][],
): PlannedNeighbourhood[] =>
  entries.map(([slug, name]) => ({ slug, name, zone, batch }));

/** The complete list of neighbourhood pages. Each must exist in data/. */
export const NEIGHBOURHOOD_PLAN: PlannedNeighbourhood[] = [
  ...p('south-1', 'South Kolkata', [
    ['ballygunge', 'Ballygunge'],
    ['alipore', 'Alipore'],
    ['new-alipore', 'New Alipore'],
    ['bhowanipore', 'Bhowanipore'],
    ['southern-avenue', 'Southern Avenue'],
    ['gariahat', 'Gariahat'],
    ['dhakuria', 'Dhakuria'],
    ['lake-gardens', 'Lake Gardens'],
    ['golf-green', 'Golf Green'],
  ]),
  ...p('south-2', 'South Kolkata', [
    ['jadavpur', 'Jadavpur'],
    ['tollygunge', 'Tollygunge'],
    ['kalighat', 'Kalighat'],
    ['rashbehari', 'Rashbehari'],
    ['garia', 'Garia'],
    ['behala', 'Behala'],
    ['joka', 'Joka'],
    ['thakurpukur', 'Thakurpukur'],
    ['haridevpur', 'Haridevpur'],
  ]),
  ...p('south-east', 'South-East Kolkata', [
    ['kasba', 'Kasba'],
    ['mukundapur', 'Mukundapur'],
    ['santoshpur', 'Santoshpur'],
    ['baghajatin', 'Baghajatin'],
    ['patuli', 'Patuli'],
    ['narendrapur', 'Narendrapur'],
    ['anandapur', 'Anandapur'],
  ]),
  // Behala side: grouped with the south-east file but placed in the south zone.
  ...p('south-east', 'South Kolkata', [
    ['barisha', 'Barisha'],
    ['parnasree', 'Parnasree'],
  ]),
  ...p('central', 'Central Kolkata', [
    ['park-street', 'Park Street'],
    ['tangra', 'Tangra'],
    ['entally', 'Entally'],
    ['hazra', 'Hazra'],
    ['lansdowne', 'Lansdowne'],
    ['maniktala', 'Maniktala'],
    ['em-bypass', 'EM Bypass'],
    ['beliaghata', 'Beliaghata'],
    ['phoolbagan', 'Phoolbagan'],
  ]),
  ...p('salt-lake-new-town', 'Salt Lake and New Town', [
    ['salt-lake', 'Salt Lake (Bidhannagar)'],
    ['salt-lake-sector-v', 'Salt Lake Sector V'],
    ['new-town', 'New Town'],
    ['rajarhat', 'Rajarhat'],
    ['baguiati', 'Baguiati'],
    ['lake-town', 'Lake Town'],
    ['kestopur', 'Kestopur'],
    ['vip-road', 'VIP Road'],
  ]),
  ...p('north', 'North Kolkata', [
    ['dum-dum', 'Dum Dum'],
    ['dum-dum-park', 'Dum Dum Park'],
    ['shyambazar', 'Shyambazar'],
    ['baranagar', 'Baranagar'],
    ['belgharia', 'Belgharia'],
    ['sinthee', 'Sinthee'],
    ['bangur', 'Bangur'],
    ['nagerbazar', 'Nagerbazar'],
    ['ultadanga', 'Ultadanga'],
    ['kankurgachi', 'Kankurgachi'],
  ]),
];
