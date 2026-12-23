import type { Article } from '../types';
import { FINISHES, SCOPES } from '@/lib/estimate';
import { formatINR } from '@/lib/locations/content';

const AUTHOR = 'Silver Storey';
const PUBLISHED = '2026-12-22';

const scope = (key: string) => SCOPES.find((s) => s.key === key)!;
const range = (key: string) =>
  `${formatINR(scope(key).from)} – ${formatINR(scope(key).to)}`;

/** The part of a price band a finish grade occupies, as the calculator does it. */
function band(key: string, finish: string) {
  const s = scope(key);
  const f = FINISHES.find((x) => x.key === finish)!;
  const at = (share: number) => formatINR(s.from + share * (s.to - s.from));
  return `${at(f.low)} – ${at(f.high)}`;
}

/** Rupees per sq ft at a stated area, rounded to the nearest ten. */
const perSqFt = (rupees: number, area: number) =>
  `₹${(Math.round(rupees / area / 10) * 10).toLocaleString('en-IN')}`;

const AREAS = [
  { key: '2bhk', label: '2BHK', area: 850 },
  { key: '3bhk', label: '3BHK', area: 1450 },
  { key: '4bhk', label: '4BHK / duplex', area: 2400 },
];

export const KOLKATA_HIRING_ARTICLES: Article[] = [
  {
    slug: 'home-interior-cost-per-sq-ft-kolkata',
    title: 'Home Interior Cost Per Sq Ft in Kolkata',
    description:
      'What Kolkata home interiors work out to per sq ft for 2BHK, 3BHK and 4BHK flats, how the figure is calculated and why it can mislead you.',
    category: 'cost-guides',
    tags: [
      'interior design cost per sq ft Kolkata',
      'home interior cost Kolkata',
      'flat interior price per square foot',
    ],
    publishedAt: PUBLISHED,
    author: AUTHOR,
    keyTakeaways: [
      `On our Kolkata price book, a 2BHK of 850 sq ft works out to about ${perSqFt(scope('2bhk').from, 850)} – ${perSqFt(scope('2bhk').to, 850)} per sq ft of carpet area.`,
      `A 3BHK of 1,450 sq ft works out to about ${perSqFt(scope('3bhk').from, 1450)} – ${perSqFt(scope('3bhk').to, 1450)} per sq ft.`,
      'Per sq ft is a quick check on a budget. It is a poor way to compare two quotes, because furniture is not spread evenly over the floor.',
    ],
    sections: [
      {
        heading: 'Kolkata home interiors per sq ft',
        paragraphs: [
          'The table divides our indicative full-home range by a mid-sized carpet area for each type of flat. It covers turnkey execution: kitchen, wardrobes, living-room units, ceilings, lighting and finishes. Painting, electrical rework, civil changes and loose furniture are extra.',
        ],
        table: {
          headers: ['Home', 'Carpet area used', 'Full-home range', 'Per sq ft'],
          rows: AREAS.map((a) => [
            a.label,
            `${a.area.toLocaleString('en-IN')} sq ft`,
            range(a.key),
            `${perSqFt(scope(a.key).from, a.area)} – ${perSqFt(scope(a.key).to, a.area)}`,
          ]),
        },
        callout:
          'These are indicative Kolkata figures, not a quote. Your own number comes from an itemised estimate after measurement.',
      },
      {
        heading: 'Why a small flat can cost more per sq ft',
        paragraphs: [
          'A kitchen costs much the same whether the flat around it is 700 or 1,000 sq ft. In the smaller flat that cost is divided by fewer square feet, so the rate rises even though the total falls. A 1BHK with a full kitchen and two wardrobes will usually show a higher rate than a 3BHK finished to the same standard.',
        ],
      },
      {
        heading: 'Three questions to ask when someone quotes a rate',
        numbered: [
          'Is it on carpet, built-up or super built-up area? The same total looks far cheaper on super built-up area.',
          'Which items are included? Ask specifically about ceilings, lighting, painting, electrical work and appliances.',
          'What board and hardware does it assume? Kitchens and bathrooms in Kolkata should be in BWP plywood or another moisture-resistant board.',
        ],
      },
      {
        heading: 'A better way to compare quotes',
        paragraphs: [
          'Ask each firm to price the same list: kitchen by running length, each wardrobe by size, ceilings by area and lighting by point. Then compare line with line. If one line is much cheaper, the reason is normally the board grade, the hardware or something left out.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the interior design cost per sq ft in Kolkata?',
        answer: `Using Silver Storey's indicative Kolkata ranges, a 2BHK of 850 sq ft carpet area works out to about ${perSqFt(scope('2bhk').from, 850)} – ${perSqFt(scope('2bhk').to, 850)} per sq ft and a 3BHK of 1,450 sq ft to about ${perSqFt(scope('3bhk').from, 1450)} – ${perSqFt(scope('3bhk').to, 1450)} per sq ft.`,
      },
      {
        question: 'Does the per sq ft rate include furniture?',
        answer:
          'It includes built-in furniture such as the kitchen, wardrobes and TV unit. Loose furniture such as sofas and dining sets, along with curtains and appliances, is separate.',
      },
      {
        question: 'Do interior designers in Kolkata charge a design fee?',
        answer:
          'Some charge a design fee and others build it into the project. At Silver Storey the consultation, measurement, itemised estimate and 3D visualisation are complimentary.',
      },
    ],
    related: [
      'small-flat-interior-design-kolkata',
      'interior-design-cost-in-kolkata',
      'low-budget-interior-design-kolkata',
      'how-to-read-an-interior-design-quote',
    ],
  },
  {
    slug: 'low-budget-interior-design-kolkata',
    title: 'Low-Budget Interior Design in Kolkata: What to Do First',
    description:
      'How to do up a Kolkata flat on a tight budget: which rooms come first, where to save safely, and what never to cut in a humid city.',
    category: 'cost-guides',
    tags: [
      'low budget interior designers in Kolkata',
      'budget interior design Kolkata',
      'affordable flat interiors Kolkata',
    ],
    publishedAt: PUBLISHED,
    author: AUTHOR,
    keyTakeaways: [
      `Essential finishes in Kolkata run about ${band('1bhk', 'essential')} for a 1BHK and ${band('2bhk', 'essential')} for a 2BHK.`,
      'If the full home does not fit the budget, do the kitchen and main wardrobes first.',
      'Save on shutter finish, ceilings and decorative panelling. Do not save on board grade near water or on hinges.',
    ],
    sections: [
      {
        heading: 'What a budget buys',
        paragraphs: [
          'Essential finish means BWP plywood, laminate shutters and standard hardware: simple to look at and built to last. These are the indicative Kolkata ranges for that grade.',
        ],
        table: {
          headers: ['Scope', 'Essential finish'],
          rows: ['1bhk', '2bhk', '3bhk', 'kitchen', 'bedroom', 'living'].map(
            (k) => [scope(k).label, band(k, 'essential')],
          ),
        },
      },
      {
        heading: 'If the budget is under the full-home figure',
        paragraphs: [
          'Phase the work so that nothing has to be undone later. Dusty and wet work goes first, then the rooms you cannot live without.',
        ],
        numbered: [
          'Seepage repairs, plumbing and any electrical points, including ones you will only need in the next phase.',
          'The kitchen: base units, sink unit, chimney and a hob counter. Tall units and extra wall cabinets can wait.',
          'One full-height wardrobe in the main bedroom.',
          'The living room: a simple TV unit now, panelling and ceiling later.',
          'The second bedroom and the balcony.',
        ],
      },
      {
        heading: 'Where saving is safe',
        bullets: [
          'Laminate instead of acrylic or PU shutters.',
          'A plain painted ceiling with good lights instead of a false ceiling in every room.',
          'Straight kitchen and L-shaped layouts, which need fewer corner fittings.',
          'Reusing sound furniture with new laminate or upholstery.',
          'Standard shutter sizes, which waste less board.',
        ],
      },
      {
        heading: 'Where it costs you later',
        bullets: [
          'Commercial-grade ply or particle board around the sink or on a damp wall. Kolkata humidity finds it.',
          'Unbranded hinges and channels, which are used every day.',
          'Unsealed edges, where moisture enters first.',
          'Covering damp with panelling instead of repairing it.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I get a 2BHK interior done in Kolkata under ₹6 lakh?',
        answer: `Our indicative 2BHK range starts at ${formatINR(scope('2bhk').from)}, so it is possible in essential finishes with a tight scope. Painting, electrical changes and loose furniture are extra, so plan them separately or phase the project.`,
      },
      {
        question: 'What is the cheapest modular kitchen worth buying?',
        answer: `Ours start at about ${formatINR(scope('kitchen').from)} in Kolkata. Below that, check exactly which board and hardware you are getting, since that is usually where the saving comes from.`,
      },
      {
        question: 'Is a carpenter cheaper than an interior company?',
        answer:
          'The labour can be cheaper. You then take on the design, buying, supervision and any correction yourself, and a written warranty is less common. Compare the finished cost, including your own time.',
      },
      {
        question: 'Do budget projects get a 3D design?',
        answer:
          'Yes. At Silver Storey the 3D visualisation, measurement and itemised estimate are free whatever the size of the project.',
      },
    ],
    related: [
      'small-flat-interior-design-kolkata',
      'interior-design-cost-in-kolkata',
      'home-interior-cost-per-sq-ft-kolkata',
      'modular-kitchen-cost-in-kolkata',
    ],
  },
  {
    slug: 'interior-designer-vs-interior-decorator-kolkata',
    title: 'Interior Designer or Interior Decorator in Kolkata?',
    description:
      'The difference between an interior designer, an interior decorator and a turnkey company in Kolkata, and which one suits your flat.',
    category: 'planning-process',
    tags: [
      'interior decorators in Kolkata',
      'interior designer vs decorator',
      'interior design company in Kolkata',
    ],
    publishedAt: PUBLISHED,
    author: AUTHOR,
    keyTakeaways: [
      'A decorator changes how a finished room looks. A designer also changes how it works.',
      'In Kolkata many firms use both names, so ask what is included instead of going by the title.',
      'A turnkey company designs, makes and installs under one contract.',
    ],
    sections: [
      {
        heading: 'The difference in one table',
        table: {
          headers: ['Question', 'Decorator', 'Designer', 'Turnkey company'],
          rows: [
            ['Furniture, colour, curtains', 'Yes', 'Yes', 'Yes'],
            ['Room layout and storage', 'Rarely', 'Yes', 'Yes'],
            ['Electrical and lighting plan', 'Rarely', 'Yes', 'Yes'],
            ['Kitchen and wardrobe drawings', 'No', 'Yes', 'Yes'],
            ['Makes and installs the furniture', 'No', 'Sometimes', 'Yes'],
            ['One contract for the whole job', 'No', 'Sometimes', 'Yes'],
          ],
        },
        paragraphs: [
          'This is the general pattern. Individual firms differ, so confirm each line before you hire.',
        ],
      },
      {
        heading: 'Which one do you need?',
        bullets: [
          'Hire a decorator when the flat already works and you want new colours, furnishings and lighting.',
          'Hire a designer when you want drawings and are happy to appoint and supervise contractors yourself.',
          'Hire a turnkey company when you have a bare or older flat and want one team responsible from drawing to handover.',
        ],
      },
      {
        heading: 'How the names are used in Kolkata',
        paragraphs: [
          'Older firms in the city often call themselves interior decorators even when they do full projects, and some newer firms use “designer” for what is mostly furnishing. The title tells you little. Ask to see a working drawing, an itemised quote and the place where the furniture is made.',
          'Silver Storey is a turnkey studio. We plan the space, show it in 3D, make the modular furniture in our Tangra workshop and install it.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are interior decorators cheaper than interior designers?',
        answer:
          'Often, because the scope is smaller. If your project needs a kitchen, wardrobes or electrical changes, add those costs before you compare.',
      },
      {
        question: 'Does Silver Storey do interior decoration in Kolkata?',
        answer:
          'Yes, as part of a design project. Colour, lighting, furniture and styling are planned together with the layout and joinery.',
      },
      {
        question: 'Do I need an architect as well?',
        answer:
          'Not for most flat interiors. You need a structural engineer or architect if you plan to remove or open a wall that may carry load, and your housing society may also need to approve it.',
      },
    ],
    related: [
      'interior-designer-vs-contractor-vs-design-build-firm',
      'interior-designers-in-kolkata-guide',
      'how-to-choose-an-interior-designer-in-india',
    ],
  },
  {
    slug: 'compare-interior-design-companies-kolkata',
    title: 'How to Compare Interior Design Companies in Kolkata',
    description:
      'Local studio, national brand or contractor? What to compare on price, materials, workshop, timeline and warranty before you sign in Kolkata.',
    category: 'city-guides',
    tags: [
      'best interior design company in Kolkata',
      'top interior designers in Kolkata',
      'interior design companies Kolkata',
    ],
    publishedAt: PUBLISHED,
    author: AUTHOR,
    keyTakeaways: [
      'Get two or three quotes for the same scope and the same board grade.',
      'Visit where the furniture is made, or at least a finished home.',
      'Judge the contract by its exclusions and payment stages.',
    ],
    sections: [
      {
        paragraphs: [
          'We are one of the companies you may be comparing, so read this with that in mind. It does not rank anyone. It lists what you can check yourself, for us as well.',
        ],
      },
      {
        heading: 'Local studio, national brand or contractor',
        table: {
          headers: ['Type', 'Usual strength', 'Check carefully'],
          rows: [
            [
              'Local studio',
              'Direct access to the people designing and building',
              'Capacity, workshop and written warranty',
            ],
            [
              'National brand',
              'Standard systems, showrooms and catalogues',
              'What is customised, who installs, and what costs extra',
            ],
            [
              'Contractor',
              'Low overhead and flexible on site',
              'Drawings, material proof and responsibility for defects',
            ],
          ],
        },
      },
      {
        heading: 'Score each quote on the same points',
        numbered: [
          'Scope: is every unit listed with its size?',
          'Boards: does it name BWP plywood for the kitchen and bathrooms?',
          'Hardware: is the brand written down?',
          'Exclusions: painting, electrical work, civil work, appliances and tax.',
          'Timeline: when does it start counting, and what happens if it slips?',
          'Payments: are they tied to stages you can see?',
          'Warranty: how long, on what, and who do you call?',
        ],
      },
      {
        heading: 'Checks you can do in a week',
        bullets: [
          'Ask for the address of the workshop and go there.',
          'Ask to speak to a client whose home is more than a year old. One monsoon shows more than a handover photo.',
          'Read the lower-rated Google reviews and how the firm replied.',
          'Ask for a sample of the exact board, with its stamp visible.',
        ],
      },
      {
        heading: 'How Silver Storey answers',
        paragraphs: [
          'Our workshop and head office are in Tangra and can be visited by appointment. Quotes are itemised, 3D design is free, and delivery is within 45 days of design approval. Modular components and installation workmanship carry a 10-year warranty with published exclusions.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which is the best interior design company in Kolkata?',
        answer:
          'There is no single best for every home. The best for yours gives an itemised quote, uses moisture-resistant board, lets you visit the workshop and puts its warranty in writing. Silver Storey is a Kolkata studio that meets those points, and you should check any other firm on the same list.',
      },
      {
        question: 'How many quotes should I get?',
        answer:
          'Two or three on an identical scope are enough. More than that usually means comparing different specifications.',
      },
      {
        question: 'Is a local Kolkata studio better than a national brand?',
        answer:
          'It depends on the project. A local workshop makes visits, changes and after-sales easier. A larger brand may offer more showrooms and standard ranges. Compare the written quote and warranty instead of the name.',
      },
    ],
    related: [
      'interior-designers-in-kolkata-guide',
      'how-to-read-an-interior-design-quote',
      'interior-designer-vs-interior-decorator-kolkata',
    ],
  },
  {
    slug: 'small-flat-interior-design-kolkata',
    title: 'Small Flat Interior Design in Kolkata: 1BHK and 2BHK',
    description:
      'Storage, layout and lighting ideas for compact Kolkata flats, with indicative 1BHK and 2BHK costs and the mistakes that make them feel smaller.',
    category: 'design-ideas',
    tags: [
      'small flat interior design Kolkata',
      '1BHK interior design Kolkata',
      '2BHK flat interior design Kolkata',
    ],
    publishedAt: PUBLISHED,
    author: AUTHOR,
    keyTakeaways: [
      'Use height first: wardrobes and kitchen units that reach the ceiling free the floor.',
      'Keep one colour running through the living room, passage and doors.',
      `Indicative Kolkata ranges are ${range('1bhk')} for a 1BHK and ${range('2bhk')} for a 2BHK.`,
    ],
    sections: [
      {
        heading: 'Plan storage before furniture',
        paragraphs: [
          'Compact flats in Behala, Garia, Tollygunge or Dum Dum usually feel small because things have nowhere to go. List what you own, including winter bedding, puja items, suitcases and the shoe pile at the door, and give each a place on the plan before choosing a sofa.',
        ],
        bullets: [
          'Wardrobes to the ceiling, with the loft for things used once a year.',
          'A bed with drawers or a hydraulic base.',
          'A shoe unit about a foot deep beside the entrance.',
          'A wall-mounted thakur ghar where there is no room for a separate one.',
        ],
      },
      {
        heading: 'Make the rooms work harder',
        bullets: [
          'A dining table that folds or sits against the kitchen wall.',
          'Sliding wardrobe shutters where the bed leaves little room for doors to swing.',
          'A study desk inside the wardrobe run instead of a separate table.',
          'A washing machine under the kitchen counter if the balcony is needed for drying clothes.',
        ],
      },
      {
        heading: 'Light, colour and air',
        paragraphs: [
          'Light walls and matt floors in one tone make rooms read as one space. Use several small lights instead of one bright tube. Keep furniture off the window wall where you can, and leave a gap behind wardrobes on outer walls so that monsoon damp can dry.',
        ],
      },
      {
        heading: 'What it costs',
        table: {
          headers: ['Home', 'Essential', 'Premium', 'Luxury'],
          rows: ['1bhk', '2bhk'].map((k) => [
            scope(k).label,
            ...FINISHES.map((f) => band(k, f.key)),
          ]),
        },
        paragraphs: [
          'These are indicative Kolkata ranges. Painting, electrical rework, civil changes and loose furniture are extra.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a 1BHK interior cost in Kolkata?',
        answer: `Our indicative range is ${range('1bhk')}. Essential finishes run about ${band('1bhk', 'essential')}.`,
      },
      {
        question: 'Is a false ceiling a good idea in a small flat?',
        answer:
          'Only where it helps. A narrow border for lights can work, but a full false ceiling lowers the room. In older flats with high ceilings you have more freedom.',
      },
      {
        question: 'Are sliding wardrobes better for small bedrooms?',
        answer:
          'Yes when there is less than about two and a half feet between the bed and the wardrobe. Otherwise hinged doors let you see everything at once and usually cost less.',
      },
    ],
    related: [
      'low-budget-interior-design-kolkata',
      'interior-design-cost-in-kolkata',
      'thakur-ghar-pooja-room-design-bengali-homes',
    ],
  },
];
