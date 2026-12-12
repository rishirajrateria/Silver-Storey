import type { Article } from '../types';

const AUTHOR = 'Silver Storey';

/**
 * Six Kolkata guides written from the Silver Storey price book (the estimator
 * bands and the service pages) and from the warranty and payment terms in
 * site.ts. Every rupee figure below comes from those sources or is plain
 * arithmetic on them, with the sum shown.
 */
export const KOLKATA_MORE_ARTICLES: Article[] = [
  {
    slug: 'interior-design-cost-per-sq-ft-kolkata',
    title: 'Interior Design Cost per Sq Ft in Kolkata (2026)',
    metaTitle: 'Interior Design Cost per Sq Ft in Kolkata (2026)',
    description:
      'Interior design cost per sq ft in Kolkata: how to convert our price-book bands into a per sq ft figure, and why area alone is a poor guide. Itemised quote.',
    category: 'cost-guides',
    tags: [
      'interior design cost per sq ft Kolkata',
      'interior rate per square foot',
      'flat interior cost Kolkata',
      'office interior cost per sq ft',
      'price per sq ft interiors',
    ],
    publishedAt: '2026-12-12',
    author: AUTHOR,
    keyTakeaways: [
      'For a Kolkata home, there is no honest single per sq ft rate. Dividing our price-book bands by carpet area gives about ₹450 to ₹1,950 per sq ft across 2BHK to 4BHK homes.',
      'Cost follows what is built in (kitchen, wardrobes, ceilings, finishes), not floor area, so two flats of the same size can differ by a factor of two.',
      'Offices and shops are priced per sq ft: ₹1,200–3,500 for offices, ₹1,500–5,000 for retail and ₹1,800–6,000 for restaurants and cafés.',
      'Ask for a quote that lists every unit and material. A single per sq ft number cannot show you what you are getting.',
    ],
    sections: [
      {
        paragraphs: [
          'Interiors for a Kolkata home do not have a fixed rate per sq ft. If you divide the Silver Storey price book by typical carpet areas, you get roughly ₹450 to ₹1,950 per sq ft of carpet area for full homes from 2BHK to 4BHK, and the spread is as important as the number. Offices, shops and cafés are different: those are priced per sq ft, and the bands are given below.',
          'This guide shows where each figure comes from, so you can check the arithmetic yourself. These are indicative baselines from our price book, not quotes, and the same baselines apply across West Bengal.',
        ],
      },
      {
        heading: 'Why homes are not priced per sq ft',
        paragraphs: [
          'A full-home interior is mostly cabinetry and finishes: the modular kitchen, the wardrobes, the TV unit, false ceilings and lighting. A 1,000 sq ft flat with a large kitchen and three wardrobes carries more joinery than a 1,000 sq ft flat with a small kitchen and one wardrobe. The first is dearer, although the area is identical.',
          'That is why our home packages are priced as ranges by home type, and why the finish grade matters more than the area. Per sq ft figures are useful as a sanity check on a quote. They are not a way to price a home.',
        ],
      },
      {
        heading: 'Home bands divided by carpet area',
        paragraphs: [
          'The table divides the low end of each price-book band by the largest typical carpet area, and the high end by the smallest. That gives the widest sensible spread. The carpet areas are the typical ones we see for each home type in Kolkata.',
        ],
        table: {
          headers: [
            'Home type',
            'Price-book band',
            'Typical carpet area',
            'Per sq ft, roughly',
          ],
          rows: [
            ['1BHK', '₹3.5–7 lakh', '400–550 sq ft', '₹640–1,750'],
            ['2BHK', '₹5.5–12 lakh', '700–1,000 sq ft', '₹550–1,700'],
            ['3BHK', '₹8–18 lakh', '1,100–1,800 sq ft', '₹450–1,650'],
            ['4BHK / duplex', '₹14–35 lakh', '1,800–3,000 sq ft', '₹470–1,950'],
          ],
        },
      },
      {
        paragraphs: [
          'The arithmetic for a 3BHK: ₹8 lakh over 1,800 sq ft is about ₹444, and ₹18 lakh over 1,100 sq ft is about ₹1,636. Rounded, that is ₹450 to ₹1,650. For a 2BHK, ₹5.5 lakh over 1,000 sq ft is ₹550 and ₹12 lakh over 700 sq ft is about ₹1,714.',
        ],
      },
      {
        heading: 'A worked example: a 1,400 sq ft 3BHK',
        paragraphs: [
          'Our estimator places three finish grades inside each band: essential in the lowest 30% of the range, premium in the next 35% and luxury in the top 35%. For a 3BHK the band is ₹8 lakh to ₹18 lakh, a spread of ₹10 lakh. Essential therefore ends at ₹11 lakh, premium at ₹14.5 lakh and luxury at ₹18 lakh.',
          'Divide each by 1,400 sq ft and you get the table below. The same flat can be priced at about ₹570 per sq ft or about ₹1,290 per sq ft, depending only on what it is built from.',
        ],
        table: {
          headers: ['Finish grade', 'Total for the flat', 'Per sq ft, roughly'],
          rows: [
            ['Essential', '₹8–11 lakh', '₹570–790'],
            ['Premium', '₹11–14.5 lakh', '₹790–1,040'],
            ['Luxury', '₹14.5–18 lakh', '₹1,040–1,290'],
          ],
        },
        callout:
          'Painting, electrical rework, civil changes and loose furniture are optional extras of about 6%, 8%, 12% and 10% of the base figure. They are not in the table.',
      },
      {
        heading: 'Offices, shops and cafés are priced per sq ft',
        paragraphs: [
          'Commercial work is the exception. A fit-out depends on floor area, density and services, so we quote it per sq ft. These are our price-book bands for Kolkata.',
        ],
        table: {
          headers: ['Space', 'Per sq ft'],
          rows: [
            ['Office', '₹1,200–3,500'],
            ['Retail store', '₹1,500–5,000'],
            ['Restaurant or café (front of house)', '₹1,800–6,000'],
          ],
        },
      },
      {
        paragraphs: [
          'For a 2,000 sq ft office, multiply the area by the band: ₹24–70 lakh across economy to premium grades. Our guide to office interior cost per sq ft in Kolkata works through the grades. Restaurant figures exclude kitchen equipment.',
        ],
      },
      {
        heading: 'Some single items are quoted per sq ft',
        paragraphs: [
          'Some individual items are measured by area. Gypsum false ceilings cost ₹90–160 per sq ft including framing and paint, POP ₹80–140, and wooden or designer ceilings ₹250–600 per sq ft. These are useful because ceilings really do scale with area.',
        ],
      },
      {
        heading: 'How to use a per sq ft number',
        paragraphs: [
          'Our guide on how to read an interior design quote shows what each section should contain, and the Kolkata cost guide gives the home bands in more detail. Used carefully, a per sq ft figure is a check on a quote, in four steps.',
        ],
        numbered: [
          'Take the total quote and divide it by your carpet area, not the built-up or super built-up area.',
          'Compare the result with the range for your home type above. A figure far below it deserves a question about what has been left out.',
          'Check that the same scope is being compared: kitchen, wardrobes, ceilings, lighting and painting should all be named.',
          'Ask for the itemised quote. The line items explain a high or low figure far better than a rate does.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the interior design cost per sq ft in Kolkata?',
        answer:
          'For full homes from 2BHK to 4BHK, dividing our price-book bands by typical carpet areas gives roughly ₹450 to ₹1,950 per sq ft. Offices are ₹1,200–3,500 per sq ft, retail ₹1,500–5,000 and restaurants or cafés ₹1,800–6,000. These are indicative baselines, not quotes.',
      },
      {
        question: 'Why do two flats of the same size cost different amounts?',
        answer:
          'Cost follows the amount of joinery and the finish grade, not the floor area. A flat with a large kitchen, several wardrobes and acrylic or veneer finishes costs far more than one with a compact kitchen and laminate, even at the same size.',
      },
      {
        question: 'Is the carpet area or the built-up area used?',
        answer:
          'Use carpet area when you compare, because it is the area you can actually fit and use. Built-up and super built-up areas include walls and common space, which makes a per sq ft figure look lower than it is.',
      },
      {
        question: 'Does the per sq ft figure include furniture and painting?',
        answer:
          'The home bands cover turnkey execution: modular kitchen, wardrobes, living-room units, false ceilings, lighting and finishes. Painting, electrical rework, civil changes and loose furniture are optional additions of about 6%, 8%, 12% and 10% of the base figure.',
      },
      {
        question: 'Do prices differ across West Bengal?',
        answer:
          'No. The estimator uses the same price book across West Bengal. For a town outside Kolkata, tell us where it is and we confirm timelines before you commit.',
      },
      {
        question: 'Can I get an exact number before I commit?',
        answer:
          'Yes. The consultation, site measurement, itemised estimate and 3D visualisation are complimentary. The itemised estimate on your real dimensions replaces any per sq ft figure.',
      },
    ],
    related: [
      'interior-design-cost-in-kolkata',
      'how-to-read-an-interior-design-quote',
      'office-interior-cost-kolkata-per-sq-ft',
      'interior-design-cost-in-india',
    ],
  },
  {
    slug: '1bhk-interior-design-cost-kolkata',
    title: '1BHK Interior Design Cost in Kolkata: ₹3.5–7 Lakh Explained',
    metaTitle: '1BHK Interior Design Cost in Kolkata: ₹3.5–7 Lakh',
    description:
      '1BHK interior design cost in Kolkata: ₹3.5–7 lakh by finish grade, what is included and what adds to it. Delivered within 45 days of design sign-off.',
    category: 'cost-guides',
    tags: [
      '1BHK interior design cost Kolkata',
      '1BHK interior cost',
      'small flat interiors Kolkata',
      'compact flat interior budget',
      'rental flat interiors',
    ],
    publishedAt: '2026-12-12',
    author: AUTHOR,
    keyTakeaways: [
      'A full 1BHK interior in Kolkata is ₹3.5–7 lakh in our price book, from a compact kitchen and wardrobe to premium finishes.',
      'Essential finishes sit at ₹3.5–4.55 lakh, premium at ₹4.55–5.78 lakh and luxury at ₹5.78–7 lakh.',
      'Painting, electrical rework, civil changes and loose furniture are extra, at about 6%, 8%, 12% and 10% of the base figure.',
      'Delivery is within 45 days of design sign-off, with a 10-year warranty on modular components and workmanship.',
    ],
    sections: [
      {
        paragraphs: [
          'A complete 1BHK interior in Kolkata costs ₹3.5–7 lakh in the Silver Storey price book. The package includes a compact modular kitchen, a wardrobe with loft, a TV unit and storage, a bed with storage, a false ceiling and lighting, and multifunctional furniture. Where you land in that range depends on the finish grade more than on the size of the flat.',
          'Most Kolkata 1BHKs are compact, typically around 400 to 550 sq ft, so every unit has to earn its place. These figures are indicative baselines from our price book, not quotes, and the same baselines apply across West Bengal.',
        ],
      },
      {
        heading: 'What the ₹3.5–7 lakh covers',
        bullets: [
          'A compact modular kitchen with chimney and hob placement.',
          'A wardrobe with loft.',
          'A TV unit and storage.',
          'A bed with storage.',
          'A false ceiling and lighting.',
          'Multifunctional furniture such as fold-down desks or storage ottomans.',
        ],
        paragraphs: [
          'Consultation, site measurement, the itemised estimate and the 3D visualisation are complimentary. A small booking token unlocks detailed design, and the 50% advance is due at contract signing, after you approve the design.',
        ],
      },
      {
        heading: 'How finish grade splits the range',
        paragraphs: [
          'The estimator places three finish grades inside each band. The 1BHK band runs from ₹3.5 lakh to ₹7 lakh, a spread of ₹3.5 lakh. Essential uses the lowest 30%, so it ends at ₹3.5 lakh plus ₹1.05 lakh, which is ₹4.55 lakh. Premium covers the next 35% and ends at ₹3.5 lakh plus ₹2.275 lakh, about ₹5.78 lakh. Luxury covers the top 35%, up to ₹7 lakh.',
        ],
        table: {
          headers: ['Finish grade', 'What it means', 'Indicative total'],
          rows: [
            [
              'Essential',
              'BWP plywood, laminate shutters, standard hardware',
              '₹3.5–4.55 lakh',
            ],
            [
              'Premium',
              'Acrylic or PU shutters, soft-close hardware, designer lighting and false ceiling',
              '₹4.55–5.78 lakh',
            ],
            [
              'Luxury',
              'Veneer, stone, glass and bespoke joinery',
              '₹5.78–7 lakh',
            ],
          ],
        },
      },
      {
        heading: 'What sits on top of the base figure',
        paragraphs: [
          'Four optional items are added as a share of the base estimate. On an essential 1BHK of ₹3.5–4.55 lakh, painting at 6% is ₹21,000–27,300, electrical rework at 8% is ₹28,000–36,400, civil changes at 12% are ₹42,000–54,600 and loose furniture at 10% is ₹35,000–45,500.',
          'Older flats are more likely to need electrical and civil work, because wiring, plumbing and plaster have aged. A new flat handed over as a shell usually needs less of it. We ask about both when we measure.',
        ],
      },
      {
        heading: 'Planning a Kolkata 1BHK so it works',
        paragraphs: [
          'Humidity decides some choices in a small flat. Keep windows and the balcony door clear of tall furniture so air crosses the flat, and avoid placing the wardrobe against a damp external wall. Use BWP plywood in the kitchen and anything near a bathroom wall.',
          'A compact Bengali kitchen needs a strong chimney, a counter near the hob for cutting fish and vegetables, and closed storage for masalas and mustard oil. A thakur shelf or niche can be fixed to a wall so it does not take floor space.',
        ],
      },
      {
        heading: 'Own home or rental',
        paragraphs: [
          'An own-home fit-out can spend on finishes you will see every day. A rental fit-out is better with durable laminate finishes that tolerate wear and wipe clean, and fewer built-in pieces a tenant might damage. Both can sit inside the same range; the grade you choose decides it. We design either from the same estimate, and our guide for first-time owners covers the order of work.',
        ],
      },
      {
        heading:
          'A worked example: an essential 1BHK with painting and electrical work',
        paragraphs: [
          'Start from the essential band of ₹3.5–4.55 lakh. Add painting at 6% (₹21,000–27,300) and electrical rework at 8% (₹28,000–36,400). At the low end that is ₹3,50,000 + ₹21,000 + ₹28,000, which is ₹3,99,000. At the high end it is ₹4,55,000 + ₹27,300 + ₹36,400, which is ₹5,18,700. Rounded, the flat comes to about ₹4.0–5.2 lakh.',
          'Add civil changes or loose furniture and the total moves again, which is why the itemised estimate after a site measurement is the figure to plan with.',
        ],
      },
      {
        heading: 'Why room prices do not simply add up',
        paragraphs: [
          'You may notice that a kitchen (₹1.4–4.5 lakh), a living room (₹2.4–6 lakh) and a bedroom (₹2.1–5 lakh) add up to more than the 1BHK band. The room ranges and the home range are defined differently, because a full-home scope covers compact versions of each room and is planned as one job. Use the 1BHK band if you want the whole flat, and the room ranges if you are doing one room at a time.',
        ],
      },
      {
        heading: 'Access, lifts and society rules',
        paragraphs: [
          'Many compact flats are in low-rise buildings without a lift, so sheets of plywood and finished units have to be carried up stairs. That is planned before work starts. Ask the society about working hours, goods movement and any deposit for interior work, and tell your designer, because those decide how many days the site work takes.',
          'The 45 days start at design sign-off. Design and 3D approval typically take 2–3 weeks before that, so a flat you want ready by a particular date should start well ahead of it.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a 1BHK interior cost in Kolkata?',
        answer:
          'A full 1BHK interior in the Silver Storey price book is ₹3.5–7 lakh. It includes a compact modular kitchen, wardrobe, TV unit, bed with storage, false ceiling and lighting. Essential finishes sit at the lower end and premium or luxury finishes at the upper end.',
      },
      {
        question: 'What is the starting price for a 1BHK?',
        answer:
          'Our 1BHK packages start at ₹3.5 lakh for essential finishes. Premium finishes take the total to about ₹5–7 lakh. The itemised estimate after a free site measurement gives the real figure for your flat.',
      },
      {
        question: 'How long does a 1BHK interior take?',
        answer:
          'Delivery is within 45 days of design sign-off. Modular units are made in our Tangra workshop while site work proceeds. The 45 days are counted from design sign-off, not from the first call.',
      },
      {
        question: 'Is the design really free?',
        answer:
          'Yes. The consultation, site measurement, itemised estimate and 3D visualisation are complimentary. A small booking token unlocks detailed design, and the 50% advance is due at contract signing after you approve the design.',
      },
      {
        question: 'What is not in the base figure?',
        answer:
          'Painting, electrical rework, civil changes and loose furniture are optional extras of about 6%, 8%, 12% and 10% of the base figure. Countertops, appliances and fittings from other brands carry their own prices and warranties.',
      },
      {
        question: 'Should I do full interiors for a flat I rent out?',
        answer:
          'It depends on the rent you expect and how long you will hold the flat. A lighter fit-out with durable finishes and a few built-in units often suits a rental. We can quote the same flat at two grades so you can compare.',
      },
    ],
    related: [
      'interior-design-cost-in-kolkata',
      'first-time-home-buyer-interior-faq',
      'new-flat-handover-to-move-in-checklist',
    ],
  },
  {
    slug: 'bathroom-renovation-cost-kolkata',
    title: 'Bathroom Renovation Cost in Kolkata: From ₹1.8 Lakh',
    metaTitle: 'Bathroom Renovation Cost in Kolkata: From ₹1.8 Lakh',
    description:
      'Bathroom renovation cost in Kolkata from ₹1.8 lakh: what is included, why waterproofing comes first and how long the work takes. Free 3D design.',
    category: 'cost-guides',
    tags: [
      'bathroom renovation cost Kolkata',
      'bathroom interior design Kolkata',
      'bathroom waterproofing',
      'bathroom remodel cost',
      'flat bathroom renovation',
    ],
    publishedAt: '2026-12-12',
    author: AUTHOR,
    keyTakeaways: [
      'A standard 5 × 8 ft bathroom renovation starts at ₹1.8 lakh, with tiling, vanity, sanitaryware and a glass partition included.',
      'Larger master bathrooms with premium tiles and fittings run ₹3–5 lakh.',
      'Waterproofing and plumbing come before tiles, and the work typically takes 12–18 working days including waterproofing cure time.',
      'A leak in a flat can damage the flat below, so check society rules before you open the floor.',
    ],
    sections: [
      {
        paragraphs: [
          'A bathroom renovation in Kolkata starts at ₹1.8 lakh for a standard 5 × 8 ft bathroom, including tiling, a vanity, sanitaryware and a glass partition. Larger master bathrooms with premium tiles and fittings run ₹3–5 lakh. A full strip-out and refit typically takes 12–18 working days, including the time the waterproofing needs to cure.',
          'Bathrooms are the most technical rooms in a flat. Waterproofing, floor slopes, plumbing points and ventilation all have to be right before any finish goes on. The figures here are indicative baselines from our price book, not quotes.',
        ],
      },
      {
        heading: 'What a renovation includes',
        bullets: [
          'A layout with wet and dry zones.',
          'A vanity with storage.',
          'A wall-hung WC with a concealed cistern.',
          'A glass shower partition.',
          'Wall and floor tiling.',
          'A mirror, lighting and ventilation.',
          'Waterproofing and plumbing.',
        ],
        paragraphs: [
          'We specify moisture-proof materials: WPC or marine-grade vanities, large-format vitrified tiles and SS-304 accessories, with Kohler or equivalent sanitaryware and faucets. We avoid MDF and particle board in a bathroom, because they swell with moisture.',
        ],
      },
      {
        heading: 'How the cost moves',
        paragraphs: [
          'The estimator band for a bathroom is ₹1.8 lakh to ₹4 lakh, a spread of ₹2.2 lakh. Essential finishes use the lowest 30% and end at about ₹2.46 lakh. Premium covers the next 35% and ends at about ₹3.23 lakh. Luxury covers the rest, up to ₹4 lakh. Large master bathrooms with premium tiles and fittings can reach ₹3–5 lakh.',
        ],
        table: {
          headers: ['Finish grade', 'Indicative total'],
          rows: [
            ['Essential', '₹1.8–2.46 lakh'],
            ['Premium', '₹2.46–3.23 lakh'],
            ['Luxury', '₹3.23–4 lakh'],
          ],
        },
      },
      {
        heading: 'What decides where you land',
        bullets: [
          'The condition of the existing room: how much has to be stripped and whether the plumbing is replaced.',
          'Whether the floor needs re-sloping to the drain.',
          'Tile size and quality, sanitaryware and fittings.',
          'Glass work and the vanity.',
          'Access in an older building and where debris can be kept.',
        ],
        paragraphs: [
          'Civil changes such as moving walls, plumbing or flooring are an optional add-on of about 12% of the base estimate in our estimator. We open walls and trace the lines first, and the estimate lists plumbing separately so you can see what is certain and what depends on what we find.',
        ],
      },
      {
        heading: 'Why waterproofing comes first',
        paragraphs: [
          'Many Kolkata bathrooms are compact and share a wall with a bedroom or kitchen, so a leak affects more than one room. In an apartment it can also stain the ceiling of the flat below. With a long monsoon and humid months, damp stays in walls and spreads.',
          'The order is: strip, repair the slab and pipes, apply the waterproofing coat on the floor and up the walls, let it cure, test it with standing water, and only then tile. Skipping the test is the usual cause of a leak that appears months later. Our damp guide explains how to trace the source of seepage before any interior work.',
        ],
      },
      {
        heading: 'Permission and timing',
        paragraphs: [
          'In an apartment, tell the housing society before work starts and ask about working hours, debris removal and lift use. Moving or replacing shared plumbing lines may need the society to agree. The renovation can be timed between festivals, and our planning guide shows how to count back from a date. If a family has only one bathroom, plan where everyone will wash for the 12–18 working days, since the room is out of use for the whole period. Ask the designer for a start date and the order of trades before you agree.',
        ],
      },
      {
        heading: 'A worked example: an essential bathroom with civil changes',
        paragraphs: [
          'Take the essential band of ₹1.8–2.46 lakh. Civil changes (walls, plumbing, flooring) add 12% of the base estimate in our estimator, which is ₹21,600 at the low end and ₹29,520 at the high end. The total is then ₹2,01,600 to ₹2,75,520, or about ₹2.0–2.8 lakh after rounding. Your own figure depends on what is found when the walls are opened.',
        ],
      },
      {
        heading: 'Checks for an older building',
        bullets: [
          'Concealed pipes that are hard to trace and may need replacing.',
          'A slab that has sunk or a floor that needs re-sloping to the drain.',
          'A ventilator that opens to a narrow shaft, which limits airflow.',
          'Shared plumbing lines that involve the society.',
        ],
        paragraphs: [
          'Older buildings are where plumbing is most often the first thing to check. We trace the lines before we draw, so the layout is based on what is actually in the wall.',
        ],
      },
      {
        heading: 'Mould, ventilation and safety',
        paragraphs: [
          'Mould on ceilings and grout is usually a ventilation problem. A working exhaust fan or ventilator, floors sloped so water drains, epoxy grout and moisture-resistant ceiling paint all help. Wiping or squeegeeing the walls after use helps more than scrubbing later.',
          'For older relatives, ask for a lower step, grab bars, anti-skid tiles and a seat in the shower. These are design choices at the start and cost far more to add later. Geysers are widely used in the cooler months, so the wiring and the placement should be safe for a wet room.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a bathroom renovation cost in Kolkata?',
        answer:
          'Silver Storey bathroom packages start at ₹1.8 lakh for a standard 5 × 8 ft bathroom including tiling, vanity, sanitaryware and a glass partition. Larger master bathrooms with premium tiles and fittings run ₹3–5 lakh.',
      },
      {
        question: 'How long does a bathroom renovation take?',
        answer:
          'A complete strip-out and refit typically takes 12–18 working days, including the time the waterproofing needs to cure. Older buildings with hidden pipes can take longer, and we confirm after opening the walls.',
      },
      {
        question: 'Why does waterproofing matter in a Kolkata bathroom?',
        answer:
          'A leak in one bathroom can stain a bedroom wall or the ceiling of the flat below. With a long monsoon, damp stays in walls and spreads. We apply the coating, test it with standing water and only then tile.',
      },
      {
        question: 'Which vanity material is best for a humid bathroom?',
        answer:
          'WPC or marine-grade plywood with a laminate or PU finish. We avoid MDF and particle board, which swell with moisture.',
      },
      {
        question: 'Can I change the bathroom layout in an apartment?',
        answer:
          'Often yes within the existing plumbing stacks, but moving shared lines may need the society’s agreement. We trace the lines and check the slab before we draw the layout.',
      },
      {
        question: 'Is the 3D design free?',
        answer:
          'Yes. The consultation, site measurement, itemised estimate and 3D visualisation are complimentary. A small booking token unlocks detailed design.',
      },
    ],
    related: [
      'damp-seepage-fixes-before-interiors-kolkata-flat',
      'housing-society-permission-for-interior-work',
      'old-south-kolkata-flat-renovation-cost',
    ],
  },
  {
    slug: 'wardrobe-design-cost-kolkata',
    title: 'Wardrobe Design and Cost in Kolkata: From ₹65,000',
    metaTitle: 'Wardrobe Design and Cost in Kolkata: From ₹65,000',
    description:
      'Wardrobe design and cost in Kolkata from ₹65,000: hinged, sliding and walk-in options, saree storage and monsoon care. Free 3D design, 10-year warranty.',
    category: 'cost-guides',
    tags: [
      'wardrobe design Kolkata',
      'wardrobe cost Kolkata',
      'sliding wardrobe',
      'walk-in wardrobe',
      'saree storage wardrobe',
    ],
    publishedAt: '2026-12-11',
    author: AUTHOR,
    keyTakeaways: [
      'A 6 × 7 ft hinged laminate wardrobe with a loft starts around ₹65,000 in Kolkata.',
      'Sliding wardrobes of 8–10 ft in acrylic or glass run ₹1.2–2 lakh, and walk-in wardrobes ₹2–3.5 lakh.',
      'Hinged wardrobes are 22–24 inches deep; sliding ones need 26–28 inches for the track.',
      'In a humid city, the board, a rear air gap and the wall behind it matter as much as the shutter finish.',
    ],
    sections: [
      {
        paragraphs: [
          'A custom wardrobe in Kolkata starts around ₹65,000 for a 6 × 7 ft hinged laminate wardrobe with a loft. Sliding wardrobes of 8–10 ft in acrylic or glass run ₹1.2–2 lakh, and walk-in wardrobes ₹2–3.5 lakh, depending on size and fittings. Our wardrobe service has an overall range of ₹65,000 to ₹3.5 lakh.',
          'The right design depends less on the price than on what you store and where the wardrobe stands. These are indicative figures from our service data, not quotes, and an itemised estimate on your measurements replaces them.',
        ],
      },
      {
        heading: 'Hinged, sliding or walk-in',
        table: {
          headers: ['Type', 'Typical size', 'Indicative cost', 'Best for'],
          rows: [
            [
              'Hinged, laminate, with loft',
              '6 × 7 ft',
              'from ₹65,000',
              'Larger rooms with space for doors to swing',
            ],
            [
              'Sliding, acrylic or glass',
              '8–10 ft',
              '₹1.2–2 lakh',
              'Narrow bedrooms where a door would hit the bed',
            ],
            [
              'Walk-in',
              'Size-dependent',
              '₹2–3.5 lakh',
              'Rooms with a spare corner or dressing area',
            ],
          ],
        },
        paragraphs: [
          'Hinged doors give wider access to the whole interior. Sliding doors save floor space but the tracks need regular cleaning, because dust and moisture gather in them. For hinged wardrobes the standard depth is 22–24 inches, and for sliding wardrobes 26–28 inches to allow for the track. A loft matches the wardrobe depth.',
        ],
      },
      {
        heading: 'What the price depends on',
        bullets: [
          'The width and height of the run, and whether a loft goes to the ceiling.',
          'The shutter finish: laminate, acrylic, veneer, glass or mirror.',
          'How many internal parts you want: drawers, trouser racks, organisers and lighting.',
          'The hardware: we use Hettich or Ebco soft-close hinges and channels.',
          'Any damp treatment the wall needs before the wardrobe is fixed.',
        ],
        paragraphs: [
          'We build wardrobes from BWP or MR plywood. The 10-year warranty covers modular components and the workmanship of their installation, subject to the Terms.',
        ],
      },
      {
        heading: 'Planning for Kolkata homes',
        paragraphs: [
          'Many Kolkata wardrobes hold sarees, ethnic wear and winter clothes that come out for a few weeks a year. Give sarees a long hanging section and shallow trays, so silk is not crushed, and keep a separate loft door for quilts and blankets. Silverfish and mildew like closed, still cupboards, so allow some air to move.',
          'In an older flat, a wardrobe is sometimes built in front of an external wall that sweats or seeps in the monsoon. Fix the leak first, then leave a small air gap at the back of the wardrobe and avoid raw MDF anywhere that can pick up moisture. If you want to keep a parent’s old almirah, we leave its space in the plan and design the new unit beside it.',
        ],
      },
      {
        heading: 'How the work goes',
        paragraphs: [
          'Panels are cut and finished at our Tangra workshop, so the work in your bedroom is mostly assembly, fixing and adjusting doors. That means less dust and noise than carpentry done entirely on site. Consultation, measurement, the itemised estimate and 3D visualisation are complimentary. Wardrobes can be part of a full home package or a single-room order, and we check the route up the stairs or lift before fixing a fitting date.',
        ],
      },
      {
        heading: 'Choosing by room, not by catalogue',
        paragraphs: [
          'Start from the room. A bedroom wide enough for a door to swing fully can take hinged doors, which give access to the whole interior and cost least. A narrow bedroom, or one where the bed sits close to the wall, usually needs sliding doors. A room with a spare corner or a separate dressing area can take a walk-in or a dressing corner.',
          'In an older flat with a tall ceiling, a full-height loft adds a lot of storage for quilts, blankets and winter wear used for a short season. In a newer apartment the ceiling is lower and the loft is shorter, so the wardrobe depends more on layout inside.',
        ],
      },
      {
        heading: 'Plan the inside before the outside',
        bullets: [
          'List what you store: long dresses and sarees, folded clothes, bags, luggage, jewellery and documents.',
          'Give each its own section: hanging length, drawers, shelves and a lockable drawer.',
          'Keep a ventilated gap so fabric is not packed airtight.',
          'Choose lighting inside the wardrobe if the room is dim.',
        ],
        paragraphs: [
          'For an elder parent’s room, lower shelves and easy-grip handles are more useful than a loft. We ask how many sarees you own and how you fold them before drawing, because the inside decides how the wardrobe is used every day.',
        ],
      },
      {
        heading: 'Looking after a wardrobe in the monsoon',
        paragraphs: [
          'Wipe the inside once before the rains and keep silica or neem sachets in the lofts. Use the cleaners recommended for laminate or acrylic and avoid harsh ones, since damage from harsh cleaners and moisture is excluded from the warranty. If a wall behind the wardrobe turns damp, call us early. Our guide on damp in Kolkata flats explains what to repair before joinery goes in.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a custom wardrobe cost in Kolkata?',
        answer:
          'A 6 × 7 ft hinged laminate wardrobe with a loft starts around ₹65,000. Sliding wardrobes of 8–10 ft in acrylic or glass run ₹1.2–2 lakh, and walk-in wardrobes ₹2–3.5 lakh, depending on size and fittings.',
      },
      {
        question: 'What is the standard wardrobe depth?',
        answer:
          'For hinged wardrobes, 22–24 inches. For sliding wardrobes, 26–28 inches to allow for the track. Loft depth matches the wardrobe.',
      },
      {
        question: 'Will a wardrobe get damp in the monsoon?',
        answer:
          'It can if the wrong board sits against a damp wall. Use BWP plywood near external walls, leave a small rear air gap, and repair any leaking wall first. Avoid raw MDF anywhere that can pick up moisture.',
      },
      {
        question: 'Is a sliding or hinged wardrobe better?',
        answer:
          'Sliding suits narrow bedrooms where a swinging door would hit the bed. Hinged doors give wider access and suit larger rooms. We usually recommend based on the width of the room.',
      },
      {
        question: 'How should I plan a wardrobe for sarees?',
        answer:
          'Give sarees a long hanging section and shallow trays rather than deep stacks, keep them off the bottom shelf and let air move. We ask how many sarees you own and how you fold them before drawing.',
      },
      {
        question: 'What does the warranty cover on a wardrobe?',
        answer:
          'The 10-year warranty covers modular components and the workmanship of their installation. Register within 7 days of handover and lodge any claim within 30 days of noticing a defect. The Terms govern every claim.',
      },
    ],
    related: [
      'laminate-vs-acrylic-vs-pu-vs-veneer',
      'interior-warranty-kolkata-what-it-covers',
      'plywood-vs-hdhmr-vs-mdf',
      'interior-design-for-humid-coastal-cities',
    ],
  },
  {
    slug: 'how-interior-designers-charge-in-kolkata',
    title: 'How Interior Designers Charge in Kolkata: Fees and Quotes',
    metaTitle: 'How Interior Designers Charge in Kolkata: Fees and Quotes',
    description:
      'How interior designers charge in Kolkata: fee models compared and how our free design and itemised quote work, with the payment schedule. Free 3D design.',
    category: 'planning-process',
    tags: [
      'interior designer fees Kolkata',
      'how interior designers charge',
      'design fee',
      'interior designer payment schedule',
      'free 3D design',
    ],
    publishedAt: '2026-12-12',
    author: AUTHOR,
    keyTakeaways: [
      'There are three common ways to pay for design: a separate design fee, a margin hidden in the execution price, or free design with an itemised quote for execution.',
      'At Silver Storey the consultation, site measurement, itemised estimate and 3D visualisation are complimentary, and you pay for execution as per the quote you approve.',
      'A small booking token unlocks detailed design. The 50% advance is due at contract signing, after you approve the design.',
      'Compare the total, not the fee: ask what is included in each model and what is left out.',
    ],
    sections: [
      {
        paragraphs: [
          'Interior designers in Kolkata charge in one of three ways: a separate design fee, a margin built into the execution price, or free design with an itemised quote for the execution. At Silver Storey the consultation, site measurement, itemised estimate and 3D visualisation are complimentary, and you pay only for execution as per the itemised quote you approve.',
          'The model matters less than what you can see. This guide explains each one, what to ask, and how our own payment schedule works, so you can compare like with like.',
        ],
      },
      {
        heading: 'The three common models',
        paragraphs: [
          'A separate design fee is stated up front, often as a fixed sum or tied to the size of the home or the project value. It pays for drawings, and execution is then quoted separately. It suits owners who want to take the drawings to any contractor.',
          'A margin inside the execution price means the design looks free, and its cost sits in the rates. This is fine when the quote is itemised, and hard to judge when it is not, because you cannot see which lines carry the margin.',
          'Free design with an itemised quote is our model. The design is complimentary, and the quote lists every unit, material and finish line by line. You pay for what is built, and you can read each line before you approve it.',
        ],
      },
      {
        heading: 'What is free at Silver Storey, and what is not',
        table: {
          headers: ['Step', 'Cost to you'],
          rows: [
            ['Consultation at your site or over video', 'Complimentary'],
            ['Site measurement', 'Complimentary'],
            ['Itemised estimate', 'Complimentary'],
            ['3D visualisation of every room', 'Complimentary'],
            [
              'Detailed design development',
              'Unlocked by a small booking token',
            ],
            ['Execution', 'As per the itemised quote you approve'],
          ],
        },
      },
      {
        paragraphs: [
          'The designer is still paid, through the execution quote you approve, which is why we recommend reading it line by line. Our guide on how to read an interior design quote lists what each section should contain.',
        ],
      },
      {
        heading: 'The payment schedule',
        paragraphs: [
          'The booking token is small. It confirms the project and unlocks detailed design development. After you approve the design, the 50% advance is due at contract signing.',
          'For modular items the schedule is 50% at contract signing and 50% before delivery of the items. For on-site work it is 50% at contract signing, 45% at mid-stage and 5% at handover. The full schedule is on our pricing structure page, and the Terms govern.',
        ],
      },
      {
        heading: 'Questions to ask any designer',
        numbered: [
          'Is there a design fee, and what does it cover?',
          'Will the execution quote be itemised, with board grade, finish and hardware brand per unit?',
          'What is excluded: countertops, appliances, lift charges, debris removal, society deposits?',
          'When is each payment due, and what has been completed by then?',
          'Who is answerable if a unit fails, and for how long is it covered in writing?',
        ],
        paragraphs: [
          'Whichever model you choose, make sure you can compare totals for the same scope. Ask each designer to price the same list of rooms and units, with the same board grade and finish, so the totals mean the same thing. A designer who charges a fee but executes cheaply can come out the same as one who charges nothing and prices execution higher.',
        ],
      },
      {
        heading: 'What happens after you sign',
        numbered: [
          'Meet our expert for a free consultation at your site or over video.',
          'Get a free estimate, with every unit, material and finish priced line by line.',
          'Pay the small booking token that confirms the project.',
          'Get 3D visualisation of every room, complimentary.',
          'Approve the design, and pay the 50% advance at contract signing.',
          'Delivery within 45 days of design sign-off, with a 10-year warranty on modular components and workmanship.',
        ],
        paragraphs: [
          'The order matters for your money: the 3D design and the itemised estimate come before the large advance, so you see the design before the main payment is due.',
        ],
      },
      {
        heading: 'Warning signs in any model',
        bullets: [
          'A lump sum with no list of units, boards, finishes or hardware brands.',
          'A single per sq ft rate offered for a home, with no definition of what it includes.',
          'A large advance requested before you have seen and approved a design.',
          'Exclusions that appear only in small print: countertops, appliances, lift charges, debris removal.',
          'No warranty in writing, or a headline number with no coverage table.',
        ],
        paragraphs: [
          'Our cost guides give Kolkata price bands, so you can check whether a number is plausible for your home type. The per sq ft guide explains why a rate on its own cannot price a home.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do interior designers in Kolkata charge a design fee?',
        answer:
          'Some do, and some include design in the execution price. At Silver Storey there is no design fee for standard residential projects: the consultation, site measurement, itemised estimate and 3D visualisation are complimentary, and you pay for execution as per the quote you approve.',
      },
      {
        question: 'Is the 3D design really free?',
        answer:
          'Yes. After the free consultation and estimate, we create 3D visualisations of every room so you can see what you are approving. A small booking token unlocks detailed design development.',
      },
      {
        question: 'How much advance do I pay?',
        answer:
          'A small booking token confirms the project. After you approve the design, the 50% advance is due at contract signing. Modular items are then 50% at signing and 50% before delivery; on-site work is 50% at signing, 45% at mid-stage and 5% at handover.',
      },
      {
        question: 'How can I tell if a quote hides a margin?',
        answer:
          'Ask for it itemised: board grade, finish and hardware brand per unit, with exclusions stated. If lines are lumped together or specifications are missing, you cannot compare it with another quote.',
      },
      {
        question: 'What should an itemised quote list?',
        answer:
          'Board grade, finish and hardware brand per unit, the area or size of each unit, and the exclusions, such as countertops, appliances, lift charges, debris removal and society deposits. Silver Storey quotes are itemised line by line.',
      },
      {
        question: 'Is there a warranty in writing?',
        answer:
          'Yes. We give a 10-year warranty on modular components and workmanship, summarised on our warranty page, with the Terms governing every claim.',
      },
    ],
    related: [
      'how-to-read-an-interior-design-quote',
      'how-to-choose-an-interior-designer-in-india',
      'interior-designer-vs-contractor-vs-design-build-firm',
    ],
  },
  {
    slug: 'interior-warranty-kolkata-what-it-covers',
    title: 'What a 10-Year Interior Warranty Covers in Kolkata',
    metaTitle: 'What a 10-Year Interior Warranty Covers in Kolkata',
    description:
      'What a 10-year interior warranty covers in Kolkata: modular components, exclusions, how to register and claim, and what to ask any designer.',
    category: 'planning-process',
    tags: [
      'interior warranty Kolkata',
      '10-year warranty interiors',
      'modular kitchen warranty',
      'warranty claim process',
      'interior designer warranty',
    ],
    publishedAt: '2026-12-12',
    author: AUTHOR,
    keyTakeaways: [
      'Silver Storey’s 10-year warranty covers modular cabinets, shutters, drawers, panels, hardware and accessories, and the workmanship of their installation.',
      'It does not cover wear and tear, damage from misuse, moisture or harsh cleaners, or third-party products that carry their own warranty.',
      'Register within 7 days of handover and lodge a claim within 30 days of noticing a defect.',
      'Gypsum false ceilings carry a shorter term of 6 months on standard gypsum, so check each item, not just the headline.',
    ],
    sections: [
      {
        paragraphs: [
          'Silver Storey’s 10-year interior warranty in Kolkata covers modular cabinets, shutters, drawers, panels, hardware and accessories, and the workmanship of their installation. A failed component is replaced free of charge. Labour, installation and transport on a claim follow the Terms. The headline term applies to the modular items we build in our Tangra workshop, not to every item in a home.',
          'This guide explains what that covers, what it does not, and how to register and claim. It also lists the questions to put to any Kolkata designer who offers a warranty. The Terms and Conditions govern every claim, and this guide is a plain-language summary.',
        ],
      },
      {
        heading: 'What is covered',
        paragraphs: [
          'The 10 years apply to modular cabinets, shutters, drawers and panels, and to hardware and accessories such as hinges, channels and baskets. They also apply to the workmanship of installing those items. A failed component is replaced free of charge.',
          'The warranty is backed by how the units are made: BWP plywood carcasses with Hettich and Ebco hardware, manufactured in our own workshop and installed by our own teams. Our warranty page gives the full coverage table.',
        ],
      },
      {
        heading: 'What is not covered',
        bullets: [
          'Labour, installation and transport charges on a claim, which follow the Terms.',
          'Normal wear and tear.',
          'Damage from misuse, moisture or harsh cleaners.',
          'Third-party products such as countertops, appliances and fittings, which carry their manufacturer’s own warranty.',
        ],
        paragraphs: [
          'Items outside the modular scope have their own terms. Gypsum false ceilings carry a term of 6 months on standard gypsum, where the area exceeds 150 sq ft. Painting, electrical work and plumbing follow the on-site services policy. Décor, appliances, lighting and furnishings carry the manufacturer’s warranty.',
        ],
      },
      {
        heading: 'How to register and claim',
        numbered: [
          'Call within 7 days of handover and share your project details. Registration is what activates the policy.',
          'Keep your handover documents, which identify your components.',
          'If something fails, notify us and lodge a claim within 30 days of noticing the defect.',
          'A representative inspects the issue and decides whether to repair on site or replace the component.',
        ],
        paragraphs: [
          'The warranty applies while the product is owned by the original purchaser and remains in its original installed position, so it does not transfer if you sell the home. A replacement does not restart the 10 years: the total never exceeds 10 years from possession.',
        ],
      },
      {
        heading: 'Humidity and the warranty',
        paragraphs: [
          'Kolkata’s monsoon is the real test of an interior. Damage from moisture is excluded, so a unit built against a damp wall is a risk for you and for the claim. That is why we repair seepage before joinery goes in, and why our damp guide and our materials comparison matter before you sign.',
        ],
      },
      {
        heading: 'Questions to ask any designer',
        numbered: [
          'Is the warranty in writing, and for how many years?',
          'Which items does it cover, and which are excluded?',
          'Who handles a claim, and who pays for labour and transport?',
          'What must I do to register, and by when?',
          'Does a replacement extend the term?',
        ],
        paragraphs: [
          'A long headline number is only useful if the covered items and the claim process are clear. Compare the coverage table, not just the years, and ask to see the written terms before you sign, not after the work is finished.',
        ],
      },
      {
        heading: 'Why a headline number is not enough',
        paragraphs: [
          'Ten years is a long time, and a warranty is only as good as its terms. The useful questions are which items are covered, for how long each, who pays for labour and transport when something fails, and what you must do to keep the cover active. A warranty with a long headline and no coverage table tells you very little.',
          'Our own warranty separates items. Modular components carry the 10 years. Gypsum ceilings, painting, electrical and plumbing carry shorter or policy-based terms, and décor, appliances and fittings carry the manufacturer’s warranty. That is stated item by item on the warranty page.',
        ],
      },
      {
        heading: 'Looking after your interior',
        bullets: [
          'Keep your handover documents, because they identify your components.',
          'Use mild cleaners; harsh cleaners are an excluded cause of damage.',
          'Fix leaks and damp walls early, since moisture damage is excluded.',
          'Keep the units in their original installed position, as cover ends if they are moved.',
          'Register on time: it is the step that activates the policy.',
        ],
        paragraphs: [
          'None of this is difficult, but it is easy to miss in the first weeks after moving in. A note on the fridge with the registration deadline saves a lot of trouble. If you are unsure whether something is covered, call us before you attempt a repair yourself, and describe the problem with a photograph if you can.',
        ],
      },
      {
        heading: 'Who stands behind it',
        paragraphs: [
          'Because our modular units are manufactured in our own Kolkata workshop and installed by our own teams, the same company is answerable for the product and the installation. When you compare warranties, ask who actually made and fitted the unit. A warranty from a designer who outsources both depends on a third party.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What does the Silver Storey 10-year warranty cover?',
        answer:
          'Modular cabinets, shutters, drawers, panels, hardware and accessories, and the workmanship of their installation. A failed component is replaced free of charge; labour, installation and transport on a claim follow the Terms.',
      },
      {
        question: 'How do I register the warranty?',
        answer:
          'Call within 7 days of handover and share your project details. Registration within this window is what activates the policy.',
      },
      {
        question: 'How do I make a claim?',
        answer:
          'Lodge the claim within 30 days of noticing a defect. A representative inspects the issue and decides whether to repair on site or replace the component.',
      },
      {
        question: 'What is not covered?',
        answer:
          'Labour, installation and transport on a claim, normal wear and tear, damage from misuse, moisture or harsh cleaners, and third-party products such as countertops, appliances and fittings, which carry their manufacturer’s own warranty.',
      },
      {
        question: 'Does a replacement restart the 10 years?',
        answer:
          'No. A replaced part is covered for the remainder of the original term, and the total never exceeds 10 years from possession.',
      },
      {
        question: 'Does the warranty transfer if I sell the flat?',
        answer:
          'No. Coverage applies while the product is owned by the original purchaser and stays in its original installed position.',
      },
    ],
    related: [
      'how-to-read-an-interior-design-quote',
      'plywood-vs-hdhmr-vs-mdf',
      'damp-seepage-fixes-before-interiors-kolkata-flat',
    ],
  },
];
