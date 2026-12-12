export interface BlogCategory {
  slug: string;
  name: string;
  /** Short line, used on cards and as the lead on the category page. */
  description: string;
  /** Search title, place first; the brand is added by the route if it fits. */
  metaTitle: string;
  /** Meta description, 120-155 characters, ending on a full sentence. */
  metaDescription: string;
  /** H1 on the category page. */
  headline: string;
  /** 60-90 words on what the category covers and who it is for. */
  intro: string;
  /** Slugs of the guides to read first. */
  featured: string[];
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  {
    slug: 'cost-guides',
    name: 'Interior Design Cost Guides',
    description:
      'Transparent, itemised cost guides for kitchens, wardrobes, full homes and commercial spaces in Kolkata and West Bengal.',
    metaTitle: 'Interior Design Cost Guides for Kolkata',
    metaDescription:
      'Interior design cost guides for Kolkata homes and offices: 2BHK, 3BHK, kitchens and fit-outs, built from our price book. Itemised quotes, free 3D design.',
    headline: 'Interior Design Cost Guides for Kolkata',
    intro:
      'These guides turn the Silver Storey price book into figures you can plan with: full-home ranges by flat size, what a modular kitchen costs by layout and finish, and office fit-out costs per sq ft. The figures are Kolkata baselines, the same ones we use across West Bengal, and they stay indicative until a site measurement turns them into an itemised quote.',
    featured: [
      'interior-design-cost-in-india',
      '2bhk-interior-design-cost',
      '3bhk-interior-design-cost',
    ],
  },
  {
    slug: 'design-ideas',
    name: 'Design Ideas & Trends',
    description:
      'Room-by-room inspiration, colour palettes, layouts and the trends we actually recommend.',
    metaTitle: 'Interior Design Ideas for Kolkata Homes',
    metaDescription:
      'Interior design ideas for Kolkata homes: living rooms, ceilings and old-house interiors, with notes on cost and humidity. Free 3D design before you commit.',
    headline: 'Interior Design Ideas for Kolkata Homes',
    intro:
      'Ideas are easy to collect and harder to fit into a real flat. The guides here start from Kolkata rooms: the compact living-dining of a cooperative flat, the high ceilings of an older house, the damp walls that decide which finishes will last. Each one says what an idea involves and roughly what it adds to the cost, so you can decide before the design stage.',
    featured: [
      'living-room-design-ideas',
      'false-ceiling-design-guide',
      'heritage-old-kolkata-house-interiors-keep-and-modernise',
    ],
  },
  {
    slug: 'materials-finishes',
    name: 'Materials & Finishes',
    description:
      'Plywood vs. HDHMR, laminate vs. acrylic, stone, hardware and everything that decides how long an interior lasts.',
    metaTitle: 'Materials and Finishes Guides for Kolkata',
    metaDescription:
      'Plywood, HDHMR, laminate and acrylic compared for Kolkata’s humid flats, with what we use and why. Free 3D design, 10-year warranty on modular work.',
    headline: 'Materials and Finishes for Kolkata Homes',
    intro:
      'Kolkata’s monsoon is the test every board, finish and hinge has to pass. These guides compare plywood grades, HDHMR and MDF, and the main shutter finishes, and say where each one belongs in a kitchen, a wardrobe or a wall unit. They explain the trade-offs plainly so that the specification in your quote makes sense when you read it.',
    featured: [
      'plywood-vs-hdhmr-vs-mdf',
      'laminate-vs-acrylic-vs-pu-vs-veneer',
      'interior-design-for-humid-coastal-cities',
    ],
  },
  {
    slug: 'modular-kitchen',
    name: 'Modular Kitchen',
    description:
      'Layouts, storage, appliances and costs for modular kitchens in Kolkata homes.',
    metaTitle: 'Modular Kitchen Guides for Kolkata Homes',
    metaDescription:
      'Modular kitchen guides for Kolkata homes: layouts, Bengali cooking needs, ventilation and cost, with prices from ₹1.4 lakh. Itemised quote, free 3D design.',
    headline: 'Modular Kitchen Guides for Kolkata Homes',
    intro:
      'A Kolkata kitchen deals with fish frying, mustard oil and months of humidity, so layout, chimney and materials matter more than the catalogue photo. Start with the layout guide to pick a shape for your room, then read the cost guides to see how layout and finish change the price, and the Bengali kitchen guide for ventilation and chimney choices.',
    featured: [
      'modular-kitchen-layouts-guide',
      'modular-kitchen-cost-guide',
      'bengali-kitchen-design-ventilation-chimney-fish-mustard-oil',
    ],
  },
  {
    slug: 'vastu-wellbeing',
    name: 'Vastu & Wellbeing',
    description:
      'Vastu-aligned planning, natural light, air quality and calm, healthy homes.',
    metaTitle: 'Vastu and Wellbeing Guides for Kolkata Homes',
    metaDescription:
      'Vastu and wellbeing guides for Kolkata homes: thakur ghar placement, light and ventilation, explained plainly. Free 3D design, itemised quote.',
    headline: 'Vastu and Wellbeing Guides for Kolkata Homes',
    intro:
      'Many of our Kolkata clients want a home that follows vastu and still looks current. These guides treat vastu as a set of traditional orientation rules, explain the reasoning in terms of light, air and layout, and show how a thakur ghar or pooja unit fits a flat of any size. They separate tradition from engineering, so you can choose what matters to your family.',
    featured: [
      'vastu-tips-for-home-interiors',
      'thakur-ghar-pooja-room-design-bengali-homes',
    ],
  },
  {
    slug: 'planning-process',
    name: 'Planning & Process',
    description:
      'How to hire a designer, read a quote, plan a timeline and avoid the common mistakes.',
    metaTitle: 'Interior Design Planning Guides for Kolkata',
    metaDescription:
      'Planning guides for Kolkata interiors: choosing a designer, reading a quote, timelines and society rules. Delivery 45 days after design sign-off.',
    headline: 'Planning Your Interiors in Kolkata',
    intro:
      'Most interior problems start before any work does: an unclear quote, a missed society rule, a handover date that ignores Durga Puja. These guides cover the order of decisions for a Kolkata flat, from choosing a designer and comparing quotes to getting permission from your housing society and sequencing work after possession.',
    featured: [
      'how-to-choose-an-interior-designer-in-india',
      'how-to-read-an-interior-design-quote',
      'how-long-do-home-interiors-take-2bhk-3bhk',
    ],
  },
  {
    slug: 'commercial',
    name: 'Commercial Interiors',
    description:
      'Offices, retail, cafés and clinics — design that earns its keep.',
    metaTitle: 'Office and Commercial Interior Guides, Kolkata',
    metaDescription:
      'Office and commercial interior guides for Kolkata: layouts, cost per sq ft and fit-out timelines. Itemised quote, free 3D design.',
    headline: 'Office and Commercial Interiors in Kolkata',
    intro:
      'Offices, shops and cafés in Kolkata have their own constraints: landlord approvals, building fit-out rules, IT commissioning dates and monsoon humidity. These guides give cost per sq ft by grade, how a fit-out is scheduled around a lease, and the difference between a large IT floor and a small professional office.',
    featured: [
      'office-interior-design-guide',
      'office-interior-cost-kolkata-per-sq-ft',
    ],
  },
  {
    slug: 'city-guides',
    name: 'City Guides',
    description:
      'Local design considerations, material markets and costs for Kolkata, its neighbourhoods and West Bengal.',
    metaTitle: 'Kolkata Interior Design City Guides',
    metaDescription:
      'Kolkata interior design city guides: old flats, New Town and Rajarhat, damp and humidity, neighbourhood by neighbourhood. Free 3D design, itemised quotes.',
    headline: 'Kolkata Neighbourhood and City Guides',
    intro:
      'Interiors in Kolkata depend on the building as much as the budget. These guides cover older south Kolkata flats and their seepage, New Town and Rajarhat apartments handed over as shells, and how to match a designer to your neighbourhood. They link to the neighbourhood pages where we list the areas we cover.',
    featured: [
      'interior-designers-in-kolkata-guide',
      'old-south-kolkata-flat-renovation-cost',
      'new-town-rajarhat-interior-cost',
      'damp-seepage-fixes-before-interiors-kolkata-flat',
    ],
  },
];

export const CATEGORY_BY_SLUG: Record<string, BlogCategory> =
  Object.fromEntries(BLOG_CATEGORIES.map((c) => [c.slug, c]));

export function categoryPath(slug: string) {
  return `/blog/category/${slug}`;
}

/** Search title for a category page: the brand only when the whole title fits. */
export function categoryMetaTitle(c: BlogCategory): string {
  const withBrand = `${c.metaTitle} | Silver Storey`;
  return withBrand.length <= 62 ? withBrand : c.metaTitle;
}
