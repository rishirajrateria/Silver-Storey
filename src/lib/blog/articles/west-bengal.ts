import type { Article, ArticleSection } from '../types';
import { EAST_CITIES } from '@/lib/locations/cities/east';
import { cityPricing, formatINR } from '@/lib/locations/content';

const AUTHOR = 'Silver Storey';
const PUBLISHED = '2026-12-22';

const city = (slug: string) => EAST_CITIES.find((c) => c.slug === slug)!;

/** Figures come from the same price book as the city pages, so they cannot drift. */
function priceTable(slugs: string[]): ArticleSection['table'] {
  const books = slugs.map((s) => cityPricing(city(s)));
  return {
    headers: ['Scope', ...slugs.map((s) => city(s).name)],
    rows: books[0].map((row, i) => [
      row.label,
      ...books.map((b) => `${formatINR(b[i].from)} – ${formatINR(b[i].to)}`),
    ]),
  };
}

const range = (slug: string, key: string) => {
  const r = cityPricing(city(slug)).find((x) => x.key === key)!;
  return `${formatINR(r.from)} – ${formatINR(r.to)}`;
};

export const WEST_BENGAL_ARTICLES: Article[] = [
  {
    slug: 'interior-design-cost-in-siliguri',
    title: 'Interior Design Cost in Siliguri: 2BHK and 3BHK',
    description:
      'Indicative Siliguri interior costs for kitchens, 2BHK, 3BHK and larger homes, what changes the figure, and how to get an itemised quote.',
    category: 'cost-guides',
    tags: ['interior design cost Siliguri', 'interior designer in Siliguri'],
    publishedAt: PUBLISHED,
    author: AUTHOR,
    keyTakeaways: [
      `Indicative full-home ranges in Siliguri are ${range('siliguri', '2bhk')} for a 2BHK and ${range('siliguri', '3bhk')} for a 3BHK.`,
      'Siliguri figures are the Kolkata price book scaled by a cost index of 0.95.',
      'Consultation, site measurement, the itemised estimate and 3D visualisation are complimentary.',
    ],
    sections: [
      {
        heading: 'Siliguri price ranges',
        paragraphs: [
          'These are indicative turnkey ranges, not a quote. The number that matters is the itemised estimate prepared after your home has been measured.',
        ],
        table: priceTable(['siliguri']),
      },
      {
        heading: 'What moves the figure',
        bullets: [
          'Board grade: boiling-water-proof (BWP) plywood costs more than commercial grade and is the safer choice near water.',
          'Shutter finish: laminate is the economical option; acrylic, PU and veneer cost progressively more.',
          'Hardware brand and the number of drawers, tall units and corner fittings.',
          'Civil, electrical and painting work, which sits on top of the furniture scope.',
          'Access to the site, especially lift size in apartments and road access for independent homes.',
        ],
      },
      {
        heading: 'How a Siliguri project runs',
        paragraphs: [
          'Siliguri is served by road from our head office and manufacturing workshop in Tangra, Kolkata. The design is approved in 3D before manufacturing starts, and you receive photo and video progress updates during execution. Confirm the schedule for your address before you book, since transport and site readiness both affect it.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a 2BHK interior cost in Siliguri?',
        answer: `The indicative range is ${range('siliguri', '2bhk')}, depending on finish grade and scope. The final figure comes from an itemised estimate after measurement.`,
      },
      {
        question: 'Is the 3D design charged separately?',
        answer: 'No. 3D visualisation is complimentary.',
      },
      {
        question: 'When do I have to pay anything?',
        answer:
          'The consultation, site measurement, estimate and 3D visualisation are complimentary. A small booking token unlocks detailed design, and the 50% advance is due at contract signing.',
      },
    ],
    related: [
      'interiors-for-siliguri-monsoon',
      'how-to-read-an-interior-design-quote',
    ],
  },
  {
    slug: 'interiors-for-siliguri-monsoon',
    title: 'Home Interiors in Siliguri: Planning for the Monsoon',
    description:
      'Siliguri gets a long, heavy monsoon. How to choose boards, finishes, kitchen details and wardrobes that cope with damp at the foot of the hills.',
    category: 'materials-finishes',
    tags: ['home interiors Siliguri', 'waterproof plywood Siliguri'],
    publishedAt: PUBLISHED,
    author: AUTHOR,
    keyTakeaways: [
      'Fix seepage before any cabinet goes up.',
      'Use BWP plywood in kitchens, bathrooms and on walls that have been damp.',
      'Design for air movement: exhausts, raised plinths and gaps behind wardrobes.',
    ],
    sections: [
      {
        heading: 'Start with the walls',
        paragraphs: [
          'New joinery hides damp without stopping it. Check external walls, window heads, bathroom-adjacent walls and ground-floor skirting, ideally during or just after the rains, and repair the source before the interiors begin.',
        ],
      },
      {
        heading: 'Materials that cope better',
        bullets: [
          'BWP grade plywood for sink units, vanities and any cabinet on a wet-side wall.',
          'Sealed edges on every exposed board, including the hidden bottom edges.',
          'Laminate or acrylic shutters, which wipe dry easily, in kitchens.',
          'Stainless steel or coated hardware to resist corrosion.',
          'Vitrified tile or stone skirting where mopping water reaches.',
        ],
      },
      {
        heading: 'Layout details worth asking for',
        bullets: [
          'A chimney and an exhaust that both vent outdoors.',
          'Kitchen base units raised on adjustable legs with a removable skirting.',
          'A small air gap between wardrobe backs and external walls.',
          'Louvred or ventilated shutters for shoe and utility storage.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is MDF suitable for a Siliguri kitchen?',
        answer:
          'Standard MDF swells when it takes in water, so keep it away from sinks and wet walls. BWP plywood is the safer carcass material there.',
      },
      {
        question: 'Should seepage be fixed before interiors start?',
        answer:
          'Yes. Cabinets and panelling hide damp but do not stop it, so repair the source and let the wall dry first.',
      },
      {
        question: 'Which shutter finish is easiest to keep dry?',
        answer:
          'Laminate and acrylic are non-porous on the face and wipe dry easily. Sealed edges matter as much as the face finish.',
      },
    ],
    related: ['interior-design-cost-in-siliguri', 'plywood-vs-hdhmr-vs-mdf'],
  },
  {
    slug: 'interior-design-cost-in-durgapur',
    title: 'Interior Design Cost in Durgapur: Full Home Guide',
    description:
      'Indicative Durgapur interior costs for kitchens, 2BHK, 3BHK and larger homes, plus what to check before you compare two quotes.',
    category: 'cost-guides',
    tags: ['interior design cost Durgapur', 'interior designer in Durgapur'],
    publishedAt: PUBLISHED,
    author: AUTHOR,
    keyTakeaways: [
      `Indicative full-home ranges in Durgapur are ${range('durgapur', '2bhk')} for a 2BHK and ${range('durgapur', '3bhk')} for a 3BHK.`,
      'Durgapur figures are the Kolkata price book scaled by a cost index of 0.9.',
    ],
    sections: [
      {
        heading: 'Durgapur price ranges',
        paragraphs: [
          'Indicative turnkey ranges. Your itemised estimate follows a site measurement.',
        ],
        table: priceTable(['durgapur']),
      },
      {
        heading: 'Before you compare quotes',
        bullets: [
          'Is the board grade named for every unit?',
          'Are the hardware and finish brands written down?',
          'Are electrical, painting and civil work included or extra?',
          'Is GST included?',
          'What does the warranty cover, and for how long?',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much is a modular kitchen in Durgapur?',
        answer: `The indicative range is ${range('durgapur', 'kitchen')}, depending on size, finish and hardware.`,
      },
      {
        question: 'Is 3D visualisation charged in Durgapur?',
        answer:
          'No. The 3D visualisation is complimentary, and you approve the design before the 50% advance is due at contract signing.',
      },
      {
        question: 'What warranty applies?',
        answer:
          'There is a 10-year warranty on modular components and workmanship, subject to the exclusions in the Terms and Conditions.',
      },
    ],
    related: [
      'how-to-read-an-interior-design-quote',
      'modular-kitchen-layouts-guide',
    ],
  },
  {
    slug: 'interior-design-west-bengal-kolkata-siliguri-durgapur',
    title: 'Interior Design Costs Across West Bengal Compared',
    description:
      'Kolkata, Siliguri and Durgapur interior price ranges side by side, and how climate and housing change the brief in each city.',
    category: 'city-guides',
    tags: [
      'interior designers in West Bengal',
      'Kolkata',
      'Siliguri',
      'Durgapur',
    ],
    publishedAt: PUBLISHED,
    author: AUTHOR,
    keyTakeaways: [
      'Kolkata is the baseline; Siliguri is indexed at 0.95 and Durgapur at 0.9.',
      'Climate and building type should change the specification, not just the price.',
    ],
    sections: [
      {
        heading: 'Price ranges side by side',
        table: priceTable(['kolkata', 'siliguri', 'durgapur']),
      },
      {
        heading: 'Kolkata',
        paragraphs: [city('kolkata').housingNote, city('kolkata').styleNote],
      },
      {
        heading: 'Siliguri',
        paragraphs: [city('siliguri').housingNote, city('siliguri').styleNote],
      },
      {
        heading: 'Durgapur',
        paragraphs: [city('durgapur').housingNote, city('durgapur').styleNote],
      },
    ],
    faqs: [
      {
        question: 'Why are prices different between West Bengal cities?',
        answer:
          'Each city applies a published cost index to the Kolkata price book: 0.95 for Siliguri and 0.9 for Durgapur.',
      },
      {
        question: 'Where is Silver Storey based?',
        answer:
          'The head office and manufacturing workshop are in Tangra, Kolkata.',
      },
      {
        question: 'Are these prices a final quote?',
        answer:
          'No. They are indicative ranges. The itemised estimate after a site measurement is the figure that applies.',
      },
    ],
    related: [
      'interior-design-cost-in-kolkata',
      'interior-design-cost-in-siliguri',
      'interior-design-cost-in-durgapur',
    ],
  },
];
