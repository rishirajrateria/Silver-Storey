import type { Article } from '../types';
import { FINISHES, SCOPES } from '@/lib/estimate';
import { CITY_BY_SLUG } from '@/lib/locations';
import { cityPrice, formatINR } from '@/lib/locations/content';

const AUTHOR = 'Silver Storey';
const PUBLISHED = '2026-12-22';

/** Price-book figures scaled to Siliguri, read lazily so imports stay acyclic. */
function band(key: string, low = 0, high = 1) {
  const city = CITY_BY_SLUG['siliguri'];
  const s = SCOPES.find((x) => x.key === key)!;
  const from = cityPrice(s.from, city);
  const to = cityPrice(s.to, city);
  const at = (share: number) => formatINR(from + share * (to - from));
  return `${at(low)} – ${at(high)}`;
}
const grades = (key: string) => FINISHES.map((f) => band(key, f.low, f.high));
const label = (key: string) => SCOPES.find((x) => x.key === key)!.label;

export const SILIGURI_ARTICLES: Article[] = [
  {
    slug: 'modular-kitchen-cost-in-siliguri',
    title: 'Modular Kitchen Cost in Siliguri: Price and Materials',
    description:
      'Indicative modular kitchen prices in Siliguri by finish, what pushes the figure up, and the boards and hardware that cope with the monsoon.',
    category: 'modular-kitchen',
    tags: [
      'modular kitchen Siliguri',
      'modular kitchen price in Siliguri',
      'kitchen design Siliguri',
    ],
    publishedAt: PUBLISHED,
    author: AUTHOR,
    keyTakeaways: [
      `A modular kitchen in Siliguri runs about ${band('kitchen')} on our price book.`,
      'Shutter finish and the number of drawers and tall units move the price most.',
      'Use BWP plywood for the carcass, above all around the sink.',
    ],
    sections: [
      {
        heading: 'Siliguri kitchen prices by finish',
        paragraphs: [
          'These are indicative ranges for a complete modular kitchen, installed. Your own figure comes from an itemised estimate after the kitchen has been measured.',
        ],
        table: {
          headers: ['Finish', 'What it means', 'Indicative range'],
          rows: FINISHES.map((f) => [
            f.label,
            f.blurb,
            band('kitchen', f.low, f.high),
          ]),
        },
      },
      {
        heading: 'What moves the price',
        bullets: [
          'Length and shape: a straight kitchen costs less than an L or U shape of the same reach, because corners need special fittings.',
          'Drawers cost more than shelves behind doors, and are easier to use every day.',
          'Tall units and wall cabinets up to the ceiling add storage and board.',
          'Laminate is the economical shutter. Acrylic and PU cost more.',
          'Countertop, sink, chimney, hob and appliances: check whether the quote includes them.',
        ],
      },
      {
        heading: 'Choosing materials for the wet months',
        bullets: [
          'BWP plywood for base units and the sink unit, with every edge sealed.',
          'Stainless-steel baskets and coated hinges.',
          'Adjustable legs under the base units, so mopping water never touches the board.',
          'A chimney that vents outside. Recirculated steam stays in the cabinets.',
        ],
      },
      {
        heading: 'Independent house or flat?',
        paragraphs: [
          'In a flat, the sink and gas positions are usually fixed, so the layout follows them. In an independent house you can often move them before the tiles go on. Settle the kitchen drawing before plumbing and electrical points are finished, because changing them later costs more.',
        ],
      },
    ],
    faqs: [
      {
        question:
          'What is the starting price of a modular kitchen in Siliguri?',
        answer: `On our price book it starts at about ${band('kitchen').split(' – ')[0]} in essential finishes: BWP plywood, laminate shutters and standard hardware.`,
      },
      {
        question: 'Which material is best for a kitchen in Siliguri?',
        answer:
          'BWP plywood with sealed edges for the cabinets and laminate or acrylic for the shutters. Keep ordinary MDF and particle board away from the sink.',
      },
      {
        question: 'Where does Silver Storey make the kitchen?',
        answer:
          'In our own workshop in Tangra, Kolkata. The units are sent to Siliguri by road and installed at your home.',
      },
    ],
    related: [
      'interior-design-west-bengal-kolkata-siliguri-durgapur',
      'how-to-choose-interior-designer-in-siliguri',
      'house-and-duplex-interiors-siliguri',
    ],
  },
  {
    slug: 'how-to-choose-interior-designer-in-siliguri',
    title: 'How to Choose an Interior Designer in Siliguri',
    description:
      'Local firm, national brand or Kolkata studio? What to ask, what to check on site and how to compare interior quotes in Siliguri fairly.',
    category: 'city-guides',
    tags: [
      'best interior designers in Siliguri',
      'interior designer in Siliguri',
      'interior decorators in Siliguri',
    ],
    publishedAt: PUBLISHED,
    author: AUTHOR,
    keyTakeaways: [
      'Compare two or three quotes for the same list of work.',
      'Ask who installs the furniture and who returns for a repair.',
      'See a home that has been through at least one monsoon.',
    ],
    sections: [
      {
        paragraphs: [
          'We are a Kolkata studio that takes up work in Siliguri, so we are one of your options and not a neutral judge. The checks below apply to us as much as to anyone.',
        ],
      },
      {
        heading: 'Your three main options',
        table: {
          headers: ['Option', 'Usual strength', 'Ask about'],
          rows: [
            [
              'Local Siliguri firm',
              'Nearby for visits and small changes',
              'Workshop, drawings and written warranty',
            ],
            [
              'National brand',
              'Standard ranges and a set process',
              'What can be customised and what costs extra',
            ],
            [
              'Studio from Kolkata',
              'Design team and own workshop',
              'Site supervision, transport and warranty visits',
            ],
          ],
        },
      },
      {
        heading: 'Questions that separate good firms from the rest',
        numbered: [
          'Can I have an itemised quote with sizes, board grade and hardware brand?',
          'Will I see each room in 3D before I pay the advance?',
          'Who supervises the site, and how often will I get updates?',
          'What is excluded: painting, electrical work, civil work, transport, tax?',
          'If a hinge fails in two years, whom do I call and how soon does someone come?',
        ],
      },
      {
        heading: 'Check a finished home',
        paragraphs: [
          'Ask to speak to a client whose interiors are more than a year old. Open the unit under the sink, look at the bottom edge of the wardrobes and check the walls behind them. A Siliguri monsoon shows the quality of the work better than any photograph.',
        ],
      },
      {
        heading: 'How Silver Storey works in Siliguri',
        paragraphs: [
          'We measure your home on site, prepare a free 3D design and an itemised estimate, make the furniture in our Tangra workshop and install it. We do not have a showroom in Siliguri, so ask us to confirm visit dates and the schedule for your address before you book.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Who are the best interior designers in Siliguri?',
        answer:
          'The best choice depends on your home and budget. Shortlist firms that give an itemised quote, use BWP plywood in wet areas, show designs in 3D first and put the warranty in writing. Silver Storey does all four for Siliguri projects from its Kolkata workshop.',
      },
      {
        question: 'Is it better to hire a local designer in Siliguri?',
        answer:
          'A local firm is easier to visit. A studio from another city can still suit you if it measures on site, supervises the installation and explains how warranty visits work.',
      },
      {
        question: 'Do interior designers in Siliguri charge for a visit?',
        answer:
          'It varies between firms, so ask first. With Silver Storey the consultation, site measurement, estimate and 3D design are free.',
      },
    ],
    related: [
      'compare-interior-design-companies-kolkata',
      'house-and-duplex-interiors-siliguri',
      'interiors-for-siliguri-monsoon',
    ],
  },
  {
    slug: 'house-and-duplex-interiors-siliguri',
    title: 'House and Duplex Interiors in Siliguri: Floor by Floor',
    description:
      'Planning interiors for an independent house or duplex in Siliguri: what to do on each floor, the order of work and indicative costs.',
    category: 'design-ideas',
    tags: [
      'house interior design Siliguri',
      'duplex interior design Siliguri',
      'bungalow interior Siliguri',
    ],
    publishedAt: PUBLISHED,
    author: AUTHOR,
    keyTakeaways: [
      'Fix the kitchen, stairs and wiring drawings before plastering and tiling finish.',
      'Protect ground-floor joinery from rising damp first.',
      `Indicative ranges are ${band('4bhk')} for a 4BHK or duplex and ${band('villa')} for a villa or bungalow.`,
    ],
    sections: [
      {
        heading: 'Ground floor',
        bullets: [
          'Keep cabinets off the floor on legs or a tiled plinth, since damp rises here first.',
          'Plan a closed place for wet umbrellas, shoes and raincoats beside the entrance.',
          'If parents live on this floor, put their bedroom near a bathroom and avoid level changes.',
          'Give the family kitchen good exhaust and a utility corner for washing.',
        ],
      },
      {
        heading: 'Stairs and landing',
        paragraphs: [
          'The space under the stairs can become storage, a puja corner or a small study. Choose the railing and the step lights early, because both need fixing points in the structure.',
        ],
      },
      {
        heading: 'Upper floors and terrace',
        bullets: [
          'Waterproof the terrace before any false ceiling is fitted below it.',
          'Use full-height wardrobes in bedrooms and leave a gap on outside walls.',
          'Put a family lounge or study on the landing if it gets good light.',
          'Warm wood tones, cane and handwoven fabric suit the hill views without making rooms dark.',
        ],
      },
      {
        heading: 'What it costs',
        table: {
          headers: ['Home', ...FINISHES.map((f) => f.label)],
          rows: ['3bhk', '4bhk', 'villa'].map((k) => [label(k), ...grades(k)]),
        },
        paragraphs: [
          'These are indicative Siliguri ranges. Painting, electrical rework, civil changes and loose furniture are extra. If you want to spread the cost, finish the floor you live on first and complete only the wiring and plumbing on the others.',
        ],
      },
    ],
    faqs: [
      {
        question: 'When should I call an interior designer for a new house?',
        answer:
          'Before the electrical and plumbing points are fixed. That is when the kitchen, wardrobes, lights and AC positions can be planned without breaking finished walls.',
      },
      {
        question: 'How much does a duplex interior cost in Siliguri?',
        answer: `Our indicative range for a 4BHK or duplex is ${band('4bhk')}, depending on finish and scope.`,
      },
      {
        question: 'Can the interiors be done one floor at a time?',
        answer:
          'Yes. Complete the wiring, plumbing and waterproofing for the whole house first, then do the furniture floor by floor.',
      },
    ],
    related: [
      'interior-design-west-bengal-kolkata-siliguri-durgapur',
      'interiors-for-siliguri-monsoon',
      'interior-design-cost-in-siliguri',
    ],
  },
];
