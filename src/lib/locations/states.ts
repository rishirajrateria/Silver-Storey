import type { StateData } from './types';

/**
 * Silver Storey takes up projects in Kolkata and the rest of West Bengal, so
 * West Bengal is the only state in the dataset. The intro and design notes
 * state only what is reliably true of the state; place-level detail lives in
 * the city, town, district and neighbourhood entries.
 */
export const STATES: StateData[] = [
  {
    slug: 'west-bengal',
    name: 'West Bengal',
    kind: 'state',
    capital: 'Kolkata',
    languages: ['Bengali'],
    districts: [
      'Alipurduar',
      'Bankura',
      'Birbhum',
      'Cooch Behar',
      'Dakshin Dinajpur',
      'Darjeeling',
      'Hooghly',
      'Howrah',
      'Jalpaiguri',
      'Jhargram',
      'Kalimpong',
      'Kolkata',
      'Malda',
      'Murshidabad',
      'Nadia',
      'North 24 Parganas',
      'Paschim Bardhaman',
      'Paschim Medinipur',
      'Purba Bardhaman',
      'Purba Medinipur',
      'Purulia',
      'South 24 Parganas',
      'Uttar Dinajpur',
    ],
    intro:
      'Our head office and workshop are in Tangra, Kolkata, and this part of the site covers Kolkata and the rest of West Bengal: the city and its neighbourhoods, the towns around it, and the districts that run from the Sundarbans delta to the Darjeeling hills. A north Kolkata house with a courtyard, a flat in a Rajarhat tower, a river town terrace and a hill bungalow are all different briefs, and the weather changes along with the buildings.',
    designNotes: [
      'Most of the state is humid for much of the year and the monsoon is heavy, so kitchens, bathrooms and wardrobes on outer walls are specified in water-resistant boards, and closed-up flats are given real ventilation rather than a sealed finish.',
      'Older houses, particularly in north and central Kolkata and in the old river towns, often have tall ceilings and thick masonry walls. That suits tall storage and cove lighting, but a damp-prone wall should be checked before anything is fixed to it.',
      'In the delta districts south of Kolkata the air can be salty and low ground can hold water in the rains, which decides hardware, ground-level joinery and how high units are lifted off the floor.',
      'The hills around Darjeeling and Kalimpong are cool and damp for long stretches, and many homes sit on slopes reached by narrow roads, so deliveries are planned in smaller loads and finishes are chosen to dry out.',
      'Cane, teak and handloom cotton are long-standing parts of Bengali homes. We use them where they suit the brief and the room, not as decoration for its own sake.',
    ],
  },
];

export const STATE_BY_SLUG: Record<string, StateData> = Object.fromEntries(
  STATES.map((s) => [s.slug, s]),
);
