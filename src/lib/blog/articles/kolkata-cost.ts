import type { Article } from '../types';

const AUTHOR = 'Silver Storey';

export const KOLKATA_COST_ARTICLES: Article[] = [
  {
    slug: 'interior-design-cost-in-kolkata',
    title: 'Interior Design Cost in Kolkata: 2BHK, 3BHK and 4BHK',
    metaTitle: 'Interior Design Cost in Kolkata: 2BHK, 3BHK and 4BHK',
    description:
      'Interior design cost in Kolkata: 2BHK ₹5.5–12 lakh, 3BHK ₹8–18 lakh and 4BHK ₹14–35 lakh by finish grade. Itemised quote, free 3D design.',
    category: 'cost-guides',
    tags: [
      'interior design cost Kolkata',
      '2BHK interior cost Kolkata',
      '3BHK interior cost Kolkata',
      '4BHK interior cost',
      'Kolkata flat interiors',
    ],
    publishedAt: '2026-10-20',
    updatedAt: '2026-12-12',
    author: AUTHOR,
    keyTakeaways: [
      'Kolkata baselines for a full home are ₹5.5–12 lakh for a 2BHK, ₹8–18 lakh for a 3BHK and ₹14–35 lakh for a 4BHK or duplex.',
      'Finish grade decides where you land inside each range: essential finishes use the lowest 30% of the band, premium the next 35%, luxury the top 35%.',
      'Painting, electrical rework, civil changes and loose furniture are extra, adding roughly 6%, 8%, 12% and 10% of the base figure.',
      'These are indicative baselines. The itemised estimate after a free site measurement is the number that matters.',
    ],
    sections: [
      {
        paragraphs: [
          'A full-home interior in Kolkata typically costs ₹5.5–12 lakh for a 2BHK, ₹8–18 lakh for a 3BHK and ₹14–35 lakh for a 4BHK or duplex. Where a home lands inside its range depends mostly on finish grade, then on how much civil work and loose furniture is included.',
          'This guide is about Kolkata specifically: the flat types we see here, how the three finish grades split each range, what sits on top of the base figure, and which Kolkata conditions change the specification. Every figure is an indicative Kolkata baseline taken from the Silver Storey estimator, not a quote. For the wider West Bengal picture, see our general cost guide.',
        ],
      },
      {
        heading: 'Kolkata baselines by home size',
        paragraphs: [
          'These are the Kolkata figures from our price book, and we use the same figures across West Bengal. The ranges cover turnkey execution: modular kitchen, wardrobes, living-room units, false ceilings, lighting and finishes. Design, measurement and 3D visualisation are complimentary.',
        ],
        table: {
          headers: ['Home type', 'Typical carpet area', 'Indicative range'],
          rows: [
            ['2BHK', '700–1,000 sq ft', '₹5.5 – 12 lakh'],
            ['3BHK', '1,100–1,800 sq ft', '₹8 – 18 lakh'],
            ['4BHK / duplex', '1,800–3,000 sq ft', '₹14 – 35 lakh'],
          ],
        },
      },
      {
        paragraphs: [
          'Notice how wide each band is. A 3BHK can cost more than twice as much at the top of the band as at the bottom, and almost none of that gap is explained by area. It comes from what the cabinets are made of, how the ceilings are finished and how much is built rather than bought loose.',
        ],
      },
      {
        heading: 'How finish grade splits each range',
        paragraphs: [
          'The estimator places three finish grades inside each band. Essential sits in the lowest 30% of the range (BWP plywood, laminate shutters, standard hardware). Premium covers the next 35% (acrylic or PU shutters, Hettich or Ebco soft-close hardware, designer lighting and false ceilings). Luxury is the top 35% (veneer, stone, glass and bespoke joinery).',
          'Applying those percentages to the ranges above gives the table below. The arithmetic for a 3BHK: the band is ₹18 lakh minus ₹8 lakh, so ₹10 lakh. Essential ends at ₹8 lakh plus 30% of ₹10 lakh, which is ₹11 lakh. Premium ends at ₹8 lakh plus 65% of ₹10 lakh, which is ₹14.5 lakh.',
        ],
        table: {
          headers: ['Home type', 'Essential', 'Premium', 'Luxury'],
          rows: [
            ['2BHK', '₹5.5 – 7.45 lakh', '₹7.45 – 9.7 lakh', '₹9.7 – 12 lakh'],
            ['3BHK', '₹8 – 11 lakh', '₹11 – 14.5 lakh', '₹14.5 – 18 lakh'],
            [
              '4BHK / duplex',
              '₹14 – 20.3 lakh',
              '₹20.3 – 27.65 lakh',
              '₹27.65 – 35 lakh',
            ],
          ],
        },
        callout:
          'Figures are rounded. A project near a grade boundary can reasonably be priced on either side of it.',
      },
      {
        heading: 'What sits on top of the base figure',
        paragraphs: [
          'The base range does not include every kind of work. The estimator treats four items as add-ons, each expressed as a share of the base: painting and wall finishes about 6%, electrical rework and lighting about 8%, civil changes (walls, plumbing, flooring) about 12%, and loose furniture and soft furnishings about 10%.',
          'A worked example makes this concrete. Take a 3BHK at premium finish, base ₹11–14.5 lakh. Add painting and electrical rework (6% + 8% = 14%): ₹11 lakh × 1.14 is about ₹12.5 lakh, and ₹14.5 lakh × 1.14 is about ₹16.5 lakh. If you also take civil changes and loose furniture (another 22%), the total share becomes 36%: ₹11 lakh × 1.36 is about ₹15 lakh, and ₹14.5 lakh × 1.36 is about ₹19.7 lakh.',
        ],
        table: {
          headers: ['Add-on', 'Share of base', 'On a ₹11–14.5 lakh base'],
          rows: [
            ['Painting and wall finishes', '6%', '₹0.66 – 0.87 lakh'],
            ['Electrical rework and lighting', '8%', '₹0.88 – 1.16 lakh'],
            [
              'Civil changes (walls, plumbing, flooring)',
              '12%',
              '₹1.32 – 1.74 lakh',
            ],
            ['Loose furniture and soft furnishings', '10%', '₹1.1 – 1.45 lakh'],
          ],
        },
      },
      {
        heading: 'Kolkata conditions that change the specification',
        paragraphs: [
          'Kolkata is humid for much of the year and the monsoon is long. That changes what we recommend for anything that touches water or sits against an outer wall. BWP (boiling water proof) plywood for the carcass, moisture-resistant boards for kitchen and bathroom cabinets, and stainless-steel baskets and fittings in wet zones cost somewhat more than the cheapest alternatives, but they are the difference between cabinets that stay square and cabinets that swell.',
          'Building type matters as much as climate. Older flats may need seepage and wiring checked before any joinery goes in, which is why civil and electrical add-ons are more likely to apply there. Newer towers usually need less of that work, but they bring their own rules on working hours, lift use and material movement. Housing societies differ on all of these, so ask your society or apartment owners’ association for its rules before the schedule is fixed.',
        ],
        bullets: [
          'Ask whether goods can use the lift, and in which hours.',
          'Ask whether the society charges a deposit or needs written permission for interior work.',
          'Ask about water, seepage or electrical history in the flat before you commit to wood-heavy joinery on that wall.',
        ],
      },
      {
        heading: 'From first call to handover',
        numbered: [
          'Free consultation and site measurement, so the estimate is drawn on your real dimensions.',
          'An itemised estimate and a 3D visualisation, both complimentary.',
          'A small booking token to unlock detailed design development.',
          'Design sign-off, then 50% advance at contract signing.',
          'Manufacturing in our Tangra workshop and installation, with delivery within 45 days of design sign-off.',
        ],
        paragraphs: [
          'Payments for modular items are 50% at contract signing and 50% before delivery. For on-site work they are 50% at signing, 45% at mid-stage and 5% at handover. Modular components and their installation workmanship carry a 10-year warranty, subject to the exclusions in the warranty terms.',
        ],
      },
      {
        heading: 'Where the money goes inside a Kolkata flat',
        paragraphs: [
          'The modular kitchen and the wardrobes are usually the most cabinet-heavy parts of a home, which is why a plan that looks cheap on the living room can still be expensive overall. The Kolkata baselines by room are shown below, and they help when you want to phase the project instead of doing the whole home at once. For what each room package contains, see our 2BHK and 3BHK cost guides.',
        ],
        table: {
          headers: ['Room', 'Indicative Kolkata range'],
          rows: [
            ['Modular kitchen', '₹1.4 – 4.5 lakh'],
            ['Bedroom', '₹2.1 – 5 lakh'],
            ['Living room', '₹2.4 – 6 lakh'],
            ['Bathroom', '₹1.8 – 4 lakh'],
          ],
        },
      },
      {
        paragraphs: [
          'These room figures overlap with the full-home ranges rather than adding up to them, so do not sum them to get a full-home price. If you have a fixed budget, start with the kitchen and the bedrooms you use daily, then add the living room and the guest rooms in a second phase. The festival calendar, school terms and the monsoon can all affect when a home can be disturbed, so plan the phases around them.',
          'One practical point on size: the 2BHK, 3BHK and 4BHK labels hide a lot of variation. Two 3BHKs can differ in carpet area by several hundred square feet, so ask for the estimate on your own measured plan, not on the label.',
        ],
      },
      {
        heading: 'How to use these numbers',
        paragraphs: [
          'Use the baselines to decide whether a plan is realistic before you spend time on layouts. If your budget for a 3BHK is ₹9 lakh, the table tells you that you are in essential-grade territory and should plan for laminate, standard hardware and a tighter scope. If it is ₹16 lakh, you can afford premium throughout or premium plus several add-ons.',
          'Then ask for an itemised estimate. A lump sum hides which line is driving the cost, and the lines you most want to adjust are usually the ones that have the biggest effect.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a 2BHK interior cost in Kolkata?',
        answer:
          'On the Silver Storey Kolkata baseline, a full 2BHK interior is about ₹5.5–12 lakh. Essential finishes sit around ₹5.5–7.45 lakh, premium around ₹7.45–9.7 lakh and luxury above that. These are indicative; the itemised estimate after site measurement is the figure to plan around.',
      },
      {
        question: 'How much does a 3BHK interior cost in Kolkata?',
        answer:
          'The indicative range is ₹8–18 lakh. Essential finishes run about ₹8–11 lakh, premium about ₹11–14.5 lakh and luxury about ₹14.5–18 lakh. Painting, electrical rework, civil changes and loose furniture are additional and can add roughly 6%, 8%, 12% and 10% of the base respectively.',
      },
      {
        question: 'Why is the range for each home size so wide?',
        answer:
          'Because finish grade, not area, drives most of the difference. Laminate shutters with standard hardware and acrylic or veneer with soft-close fittings and designer lighting are very different products. Number of modular units, ceiling work and whether civil changes are needed also move the figure within the same carpet area.',
      },
      {
        question: 'Is the design fee extra?',
        answer:
          'No. Consultation, site measurement, the itemised estimate and 3D visualisation are complimentary. A small booking token unlocks detailed design development, and the 50% advance falls due at contract signing, after you approve the design. The ranges in this guide are for execution of the interiors.',
      },
      {
        question: 'How long does a full-home interior take?',
        answer:
          'Delivery is within 45 days of design sign-off. Cabinets are manufactured in our Tangra workshop while site preparation goes ahead, then installed. A home that needs substantial civil work, or a society that restricts working hours, can take longer, and we confirm the schedule before you commit.',
      },
      {
        question: 'Should I budget extra beyond the estimate?',
        answer:
          'Keep a reserve for what the survey cannot reveal, especially in older flats where seepage or wiring problems appear once surfaces are opened. Loose furniture, curtains and appliances are often outside the interior scope, so confirm what is included in the estimate before you compare it with another quote.',
      },
    ],
    related: [
      'interior-design-cost-in-india',
      'new-town-rajarhat-interior-cost',
      'office-interior-cost-kolkata-per-sq-ft',
      '2bhk-interior-design-cost',
      '3bhk-interior-design-cost',
    ],
  },
  {
    slug: 'new-town-rajarhat-interior-cost',
    title: 'Interior Cost for New Town and Rajarhat Apartments',
    metaTitle: 'Interior Cost for New Town and Rajarhat Flats',
    description:
      'New Town and Rajarhat interior cost for builder-handover flats: what to check at possession, the order of work and 2BHK and 3BHK costs. Free 3D design.',
    category: 'city-guides',
    tags: [
      'New Town interior design',
      'Rajarhat interior cost',
      'builder handover interiors',
      'new flat interior cost Kolkata',
      'apartment interiors Kolkata',
    ],
    publishedAt: '2026-10-30',
    author: AUTHOR,
    keyTakeaways: [
      'For a new New Town or Rajarhat flat, the base figures are ₹5.5–12 lakh for a 2BHK and ₹8–18 lakh for a 3BHK, and a bare-shell handover usually needs less civil work than an older flat.',
      'Inspect the flat at possession and list every defect before interior work starts, so the builder’s snags are not mixed up with ours.',
      'Cabinets can be built in the workshop while the flat is being prepared, which is how delivery stays within 45 days of design sign-off.',
      'Society rules on lift use, working hours and deposits vary by complex, so ask before the schedule is fixed.',
    ],
    sections: [
      {
        paragraphs: [
          'Finishing a new apartment in New Town or Rajarhat typically costs ₹5.5–12 lakh for a 2BHK and ₹8–18 lakh for a 3BHK on Silver Storey’s Kolkata baseline, with the exact figure set by finish grade and how much the handover state leaves undone. Because the flat is new, civil changes are usually a smaller part of the bill than in an older home.',
          'This guide follows the sequence a new-flat owner actually goes through: what to check at possession, what a builder handover usually does and does not include, how to order the work, and how the numbers work for 2BHK and 3BHK plans. All figures are indicative baselines, not quotes.',
        ],
      },
      {
        heading: 'What “builder handover” usually means',
        paragraphs: [
          'Handover standards differ between projects and between agreements, so treat the following as a checklist rather than a promise. Handover standards differ widely between projects and agreements, from close to a bare shell to flooring, fittings and a kitchen platform already in place. Your sale agreement and the brochure specification are what count, so list exactly what is supplied before you plan interior scope.',
          'Before any design is frozen, walk the flat with the agreement in hand. Note what has been supplied, what is missing and what looks wrong. Handover defects belong on the builder’s snag list and should be raised with the builder; they should not be quietly absorbed into an interior budget. Our new-flat handover checklist walks through the inspection step by step.',
        ],
      },
      {
        heading: 'Indicative costs for a new flat',
        paragraphs: [
          'The table uses the Silver Storey estimator’s Kolkata baselines. Essential covers the lowest 30% of each range, premium the next 35%, and luxury the top 35%. Arithmetic for the 2BHK: the band is ₹12 lakh minus ₹5.5 lakh, so ₹6.5 lakh; essential therefore ends at ₹5.5 lakh plus 30% of ₹6.5 lakh, about ₹7.45 lakh.',
        ],
        table: {
          headers: ['Plan', 'Essential', 'Premium', 'Luxury'],
          rows: [
            ['2BHK', '₹5.5 – 7.45 lakh', '₹7.45 – 9.7 lakh', '₹9.7 – 12 lakh'],
            ['3BHK', '₹8 – 11 lakh', '₹11 – 14.5 lakh', '₹14.5 – 18 lakh'],
          ],
        },
      },
      {
        paragraphs: [
          'Add-ons are shares of the base. For a 2BHK at premium finish (₹7.45–9.7 lakh), electrical rework and lighting at 8% add about ₹0.6–0.78 lakh, and painting and wall finishes at 6% add about ₹0.45–0.58 lakh. Together that brings the home to roughly ₹8.5–11.1 lakh before any loose furniture.',
          'In a new flat the civil add-on (12%) often applies to only part of the home, for example a half-height wall removed or an extra point relocated, so ask for it to be priced line by line instead of assumed.',
        ],
      },
      {
        heading: 'The order of work that keeps delivery on time',
        paragraphs: [
          'Our delivery commitment is within 45 days of design sign-off. In a new flat, the way that works is by running two tracks in parallel: the flat is prepared on site while the modular items are made in our Tangra workshop.',
        ],
        numbered: [
          'Possession and snag list with the builder.',
          'Site measurement on the finished walls, because cabinets are built to those dimensions.',
          'Itemised estimate and 3D visualisation, then design sign-off.',
          'On site: electrical points, ceiling framing, any wall changes, painting preparation.',
          'In the workshop: kitchen, wardrobes, TV units and other modular items are manufactured.',
          'Installation, lighting, painting touch-ups, then handover.',
        ],
      },
      {
        paragraphs: [
          'Measure after possession, not from the brochure plan. Cabinets cut to plan dimensions can fail to fit a real room by a few centimetres, and the gap is visible in a kitchen.',
        ],
      },
      {
        heading: 'Society rules, lifts and deliveries',
        paragraphs: [
          'Large complexes usually have rules for contractors: permitted hours, noise limits, whether debris can go down the passenger lift, whether a refundable deposit or a registration is needed and how materials are brought in. These vary by complex and sometimes change, so ask the society office or the apartment owners’ association for the current rules rather than relying on what a neighbour was told.',
          'These rules matter because they set your working window. Our guide to housing society permission for interior work covers what to ask and in what order. Most homes here are in towers and apartment complexes, so lift booking and material movement usually need planning with the building office; check the details for your own complex.',
        ],
      },
      {
        heading: 'Specification points for high-rise flats',
        bullets: [
          'Humidity affects every Kolkata home, high-rise or not. BWP plywood for kitchen and bathroom cabinets and stainless-steel fittings in wet areas are still the safer choice.',
          'On upper floors, check outer-wall and window junctions for stains after the monsoon before fixing wardrobes against those walls.',
          'Check the load and position of ceiling points before agreeing a heavy chandelier or a deep false ceiling.',
          'Plan air-conditioner positions with the electrician and the ceiling designer together, so the outdoor-unit location, drain and wiring route agree.',
        ],
      },
      {
        heading: 'Common mistakes with a new flat',
        bullets: [
          'Freezing the design from the brochure plan, then discovering the rooms are slightly different.',
          'Ordering cabinets before the electrical and plumbing points are final, which forces cuts and patches later.',
          'Treating builder snags as part of the interior contract, so nobody is clearly responsible for fixing them.',
          'Choosing a very heavy false ceiling or a large light fitting without checking the ceiling points first.',
          'Fixing a move-in date before confirming the society’s rules on working hours and materials.',
        ],
        paragraphs: [
          'A new flat gives you a clean start, which is exactly why it is worth slowing down at the beginning. The decisions you make in the first two weeks, the layout, the kitchen position, the lighting plan, are the ones that are hard and expensive to change once the walls are painted. The modular work is the easy part to build to schedule when those decisions are settled.',
          'For a 3BHK, remember that the base range is ₹8–18 lakh and the same add-on logic applies: at premium finish with electrical rework (8%), the base of ₹11–14.5 lakh becomes about ₹11.9–15.7 lakh.',
        ],
      },
      {
        heading: 'Deciding what to do first',
        paragraphs: [
          'If the budget is tight, finish the kitchen, wardrobes and lighting first, because those are the items that are hardest to retrofit once you are living in the flat. Loose furniture, curtains and decorative pieces can follow at your own pace. Many owners do the whole 2BHK in one go; the point is to know which items are structural to daily life and which are not.',
          'Silver Storey takes up projects across Kolkata, including New Town and Rajarhat. The consultation, site measurement, itemised estimate and 3D visualisation are complimentary, so you can see the full scope and cost before paying the booking token.',
        ],
      },
    ],
    faqs: [
      {
        question:
          'How much does it cost to do interiors in a new 2BHK in New Town?',
        answer:
          'On the Kolkata baseline, a full 2BHK is about ₹5.5–12 lakh, with essential finishes near ₹5.5–7.45 lakh and premium near ₹7.45–9.7 lakh. Painting, electrical rework, civil changes and loose furniture are extra. The itemised estimate after site measurement is the figure to rely on.',
      },
      {
        question: 'Do I need interiors if the builder gives a finished flat?',
        answer:
          'Often yes, but check. What a builder supplies varies by project, and cabinets, wardrobes, ceilings, lighting design and a designed kitchen are commonly not part of it. Your agreement and brochure specification show exactly what is included.',
      },
      {
        question: 'When should I start the interiors?',
        answer:
          'Begin planning before possession, but measure only after you have inspected and taken possession of the flat. Measurements on the finished walls prevent fitting errors. Cabinets can then be built in the workshop while on-site preparation proceeds, which is how delivery stays within 45 days of design sign-off.',
      },
      {
        question: 'Are there restrictions on interior work in a society?',
        answer:
          'Many complexes have rules on working hours, noise, lift use for materials and debris, and sometimes a deposit or permission letter. These vary by society and can change, so ask the society office or the apartment owners’ association for current rules before fixing the schedule.',
      },
      {
        question: 'Can I do only the kitchen and wardrobes first?',
        answer:
          'Yes. A modular kitchen on the Kolkata baseline runs about ₹1.4–4.5 lakh, and many owners start with the kitchen and wardrobes, then add rooms later. Starting with those makes sense because they are the hardest to retrofit once the family has moved in.',
      },
      {
        question: 'Do you take up projects in New Town and Rajarhat?',
        answer:
          'Yes. Silver Storey takes up projects across Kolkata from its head office and workshop in Tangra, including New Town and Rajarhat. Consultation, site measurement, the itemised estimate and 3D visualisation are complimentary, so you can review the scope and cost before you commit to the booking token.',
      },
    ],
    related: [
      'interior-design-cost-in-kolkata',
      'new-flat-handover-to-move-in-checklist',
      'housing-society-permission-for-interior-work',
      '2bhk-interior-design-cost',
      '3bhk-interior-design-cost',
    ],
  },
  {
    slug: 'old-south-kolkata-flat-renovation-cost',
    title: 'Old Kolkata Flat Renovation: Scope and Budget',
    description:
      'Old Kolkata flat renovation: scope, phasing and budget, with a worked kitchen and two-bathroom example. Itemised quote, free 3D design.',
    category: 'city-guides',
    tags: [
      'old flat renovation Kolkata',
      'south Kolkata flat renovation',
      'flat renovation cost',
      'home renovation Kolkata',
      'seepage and rewiring',
      'cooperative flat renovation',
    ],
    publishedAt: '2026-11-10',
    author: AUTHOR,
    keyTakeaways: [
      'A partial renovation of kitchen, bathrooms and paint typically costs ₹3–8 lakh and a full renovation ₹10–30 lakh, depending on size.',
      'In an old flat, the big cost drivers are hidden: seepage, ageing wiring and plumbing, and uneven floors and walls.',
      'Do the survey first and keep a separate reserve for what it reveals. The estimator’s 12% civil add-on covers planned wall, plumbing and flooring changes; it is not a substitute for that reserve.',
      'Check with your housing society before removing or altering any wall, and before bringing materials in, because rules differ by building.',
    ],
    sections: [
      {
        paragraphs: [
          'Renovating an older flat in Kolkata typically costs ₹3–8 lakh for a partial job covering the kitchen, bathrooms and paint, and ₹10–30 lakh for a full renovation with flooring, rewiring and new interiors. The wide gap is because old flats hide problems that a new apartment does not.',
          'This guide is about scope, phasing and budget. For finding and fixing the source of damp, see our separate guide on damp and seepage before interiors. Figures use the Silver Storey price book and are indicative Kolkata baselines, not a quote for any particular building.',
        ],
      },
      {
        heading: 'Start with a condition survey, not a mood board',
        paragraphs: [
          'The right first step for a flat that has been lived in for decades is a survey. Design decisions that ignore what is behind the walls lead to repaired tiles over damp plaster and new cabinets on a leaking wall. Our co-founder Subham Bhattacharya is a civil engineer, and the survey is the part of a project where that background matters most.',
        ],
        bullets: [
          'Damp and seepage: have the source found and treated before any finish goes on (see the damp guide linked below).',
          'Wiring: ask when it was last replaced and whether it can carry air conditioners, induction hobs and geysers together.',
          'Plumbing: old pipes can corrode and leak at joints once the wall is opened.',
          'Floors and walls: old surfaces are often uneven, which affects tiles, cabinets and door alignment.',
          'Ceilings: older cooperative flats, such as many from the 1970s, often have higher ceilings than modern flats, which changes false-ceiling choices and the look of the room.',
        ],
      },
      {
        heading: 'What drives the cost',
        paragraphs: [
          'Scope decides the bill more than anything else. A kitchen and two bathrooms refit costs a fraction of a gut renovation, even in the same flat. The table sets out the main drivers and what to ask for in each case.',
        ],
        table: {
          headers: [
            'Cost driver',
            'Why it matters in an older flat',
            'What to ask',
          ],
          rows: [
            [
              'Waterproofing and seepage repair',
              'New finishes fail quickly on damp walls and slabs',
              'Is the cause found and treated before tiling or joinery?',
            ],
            [
              'Rewiring and electrical points',
              'Old circuits may not suit present loads',
              'Is the whole circuit replaced or only the visible points?',
            ],
            [
              'Plumbing replacement',
              'Concealed pipes are costly to fix later',
              'Which pipes are replaced while walls are open?',
            ],
            [
              'Flooring and levelling',
              'Uneven bases need preparation before new flooring',
              'Is levelling in the quote or an extra?',
            ],
            [
              'Demolition and debris removal',
              'Access and removal rules shape the cost',
              'How is debris taken out and who pays for it?',
            ],
            [
              'Structural or layout changes',
              'Some walls may carry load in older buildings',
              'Has an engineer and the society approved the change?',
            ],
          ],
        },
      },
      {
        heading: 'A worked budget: kitchen and two bathrooms',
        paragraphs: [
          'Consider a flat where the owner wants a new kitchen and two refitted bathrooms, with the rest only repainted. Using the estimator’s room baselines at essential finish (the lowest 30% of each range): the kitchen runs ₹1.4–2.33 lakh, and each bathroom ₹1.8–2.46 lakh, so the two bathrooms are ₹3.6–4.92 lakh. That brings the three rooms to ₹5–7.25 lakh.',
          'Now add electrical rework and lighting (8%) and civil changes (12%), a combined 20%. ₹5 lakh × 1.2 is ₹6 lakh, and ₹7.25 lakh × 1.2 is ₹8.7 lakh. So the realistic envelope is about ₹6–8.7 lakh, at the top end of or slightly above the typical partial-renovation range, because two bathrooms and a kitchen are the most expensive rooms to touch.',
        ],
        table: {
          headers: ['Item', 'Low', 'High'],
          rows: [
            ['Kitchen, essential finish', '₹1.4 lakh', '₹2.33 lakh'],
            ['Two bathrooms, essential finish', '₹3.6 lakh', '₹4.92 lakh'],
            ['Subtotal', '₹5 lakh', '₹7.25 lakh'],
            [
              'Add electrical (8%) and civil (12%): × 1.2',
              '₹6 lakh',
              '₹8.7 lakh',
            ],
          ],
        },
        callout:
          'Treat this as a way of thinking about the budget, not a price for your flat. Bathroom size, fittings and what the survey finds will move it.',
      },
      {
        heading: 'Access, stairs and neighbours',
        paragraphs: [
          'Many older buildings have no lift, narrow stairways or limited space for vehicles to stop. That affects how modular components are carried up, how long installation takes and where debris sits until it is removed. Ask us about it at the first visit and look at the route for yourself.',
          'Cooperative and older apartment buildings often have their own rules for contractors, hours of work and structural changes. Ask your society or owners’ association before you commit to a schedule, especially for anything that touches a common wall, a balcony or a plumbing stack that serves other flats.',
        ],
      },
      {
        heading: 'Phasing the work to control the bill',
        paragraphs: [
          'Not every old flat needs everything done at once. A sensible order is to treat the building first (seepage, wiring, plumbing), then the wet rooms, then the kitchen, then the bedrooms and living areas. That order protects new finishes from old defects and lets you stop at any point with a home that works.',
          'If the budget cannot cover the whole flat, finish the services and the kitchen properly and leave decorative items for later. Money spent on a new wardrobe against a damp wall is money spent twice.',
        ],
        numbered: [
          'Survey and written scope, with seepage and wiring findings listed separately.',
          'Waterproofing, rewiring and plumbing while surfaces are open.',
          'Flooring and tiling, including levelling where needed.',
          'Kitchen and bathroom fittings.',
          'Modular wardrobes, TV units, ceilings and lighting.',
          'Painting and final snagging.',
        ],
      },
      {
        heading: 'Living in the flat during the work',
        paragraphs: [
          'For a partial renovation, it is often possible to stay, with work phased room by room behind dust barriers. For a full renovation, we recommend moving out for 4 to 8 weeks, since flooring, rewiring and painting disturb every room. If you can move out, the project is faster and cleaner and the finish is better.',
          'Whichever you choose, plan the kitchen first. A family can get through a bathroom being closed for a few days; a kitchen out of use for weeks is much harder.',
        ],
      },
      {
        heading: 'What the 10-year warranty does and does not cover',
        paragraphs: [
          'Our warranty covers modular cabinets, shutters, drawers, panels, hardware and accessories, and the workmanship of their installation. It does not cover labour, installation and transport charges on a claim, normal wear and tear, damage from misuse, moisture or harsh cleaners, or third-party products such as countertops, appliances and fittings, which carry their manufacturer’s own warranty. That is another reason to treat seepage first: moisture damage is excluded from the warranty.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does it cost to renovate an old flat in Kolkata?',
        answer:
          'On our price book, a partial renovation covering kitchen, bathrooms and paint typically costs ₹3–8 lakh, and a full renovation with flooring, rewiring and new interiors ₹10–30 lakh depending on size. The survey result, especially seepage and wiring, can move a figure considerably.',
      },
      {
        question: 'What is the first thing to check in an old flat?',
        answer:
          'Damp and seepage, then wiring and plumbing. New finishes over a wet wall fail quickly, and concealed pipes are expensive to replace once everything is finished. A condition survey before design lets you plan the scope and set aside money for what it reveals.',
      },
      {
        question: 'Can I live in the flat during renovation?',
        answer:
          'For a partial renovation, usually yes, with work phased room by room and dust barriers. For a full renovation we recommend moving out for 4 to 8 weeks, because flooring, rewiring and painting disturb every room. The project is typically faster and cleaner if the home is empty.',
      },
      {
        question: 'Can I remove a wall in an older building?',
        answer:
          'Not without checking. In older buildings, some walls may be load-bearing, and changes can also need permission from your housing society or the relevant civic body. Have a structural engineer inspect the wall and confirm the approval route with the society before any demolition is scheduled.',
      },
      {
        question: 'How much should I keep as a reserve?',
        answer:
          'Keep a separate reserve for what the survey cannot see, such as seepage or concealed plumbing found once surfaces are opened. How much depends on the building, so ask for each repair to be itemised. The estimator’s 12% civil add-on covers planned changes only.',
      },
      {
        question: 'Does Silver Storey take up renovation of old flats?',
        answer:
          'Yes. We take up renovation and remodelling projects, including kitchen and bathroom refits, layout changes, flooring, painting and rewiring. Consultation, site measurement, the itemised estimate and 3D visualisation are complimentary, so you can see scope and cost before committing to the booking token.',
      },
    ],
    related: [
      'heritage-old-kolkata-house-interiors-keep-and-modernise',
      'damp-seepage-fixes-before-interiors-kolkata-flat',
      'interior-design-cost-in-kolkata',
      'interior-designers-in-kolkata-guide',
      'interior-design-for-humid-coastal-cities',
    ],
  },
  {
    slug: 'office-interior-cost-kolkata-per-sq-ft',
    title: 'Office Interior Cost in Kolkata Per Sq Ft',
    description:
      'Office interior cost per sq ft in Kolkata, from Sector V IT offices to small chambers, with worked totals. Itemised quote, free 3D design.',
    category: 'commercial',
    tags: [
      'office interior cost Kolkata',
      'office fit out cost per sq ft',
      'Sector V office interior',
      'Salt Lake office design',
      'IT office interior',
      'small office interior',
    ],
    publishedAt: '2026-11-21',
    updatedAt: '2026-12-12',
    author: AUTHOR,
    keyTakeaways: [
      'Office interiors cost ₹1,200–3,500 per sq ft of carpet area in our Kolkata baseline; economy, mid-range and premium grades split that range.',
      'An IT office spends its money on density, meeting rooms, breakout space and services; a small professional office spends it on privacy, reception and storage.',
      'If the building does not supply HVAC, fire and IT cabling, add about ₹300–600 per sq ft.',
      'Most 2,000–5,000 sq ft offices finish within 6–10 weeks of design approval, so the lease and IT dates drive the plan.',
    ],
    sections: [
      {
        paragraphs: [
          'Office interiors in Kolkata typically cost ₹1,200–3,500 per sq ft of carpet area, split roughly into economy (₹1,200–1,800), mid-range (₹1,800–2,600) and premium (₹2,600–3,500 and above). For a 2,000 sq ft office that is ₹24–36 lakh at economy, ₹36–52 lakh at mid-range and ₹52–70 lakh at premium, which is the area multiplied by each band.',
          'Our general office guide covers space planning ratios and the fit-out timeline. This article does something narrower: it compares two kinds of Kolkata office, the larger IT or ITES floor of the kind found in Sector V, and the small professional office, and shows how the cost per sq ft is built for each. Figures are indicative baselines, not quotes.',
        ],
      },
      {
        heading: 'Cost per sq ft by grade',
        paragraphs: [
          'The grade you choose matters more than the neighbourhood. Economy is ₹1,200–1,800 per sq ft, mid-range ₹1,800–2,600 and premium ₹2,600–3,500 and above. Our office interior design guide describes what each grade contains and how space is planned; this page is for the totals.',
        ],
      },
      {
        heading: 'IT and ITES offices: Sector V style floors',
        paragraphs: [
          'Sector V, in Salt Lake (Bidhannagar), is a long-established IT and ITES business district in Kolkata, and offices of that kind tend to share a pattern: large open floors, many workstations, several meeting rooms, a pantry or cafeteria and a small server or IT room. Their cost is driven by density and services more than by finishes.',
          'Open workstations, meeting rooms, a breakout area and a reception share one floor, and our office design guide explains how to plan those ratios. Services follow the headcount: more air-conditioning load, more power and data points, and more fire-safety coordination.',
          'A worked example: 3,000 sq ft at mid-range. 3,000 × ₹1,800 is ₹54 lakh and 3,000 × ₹2,600 is ₹78 lakh. If the building does not supply HVAC, fire and IT cabling, add ₹300–600 per sq ft: 3,000 × ₹300 is ₹9 lakh and 3,000 × ₹600 is ₹18 lakh. The all-in range is therefore about ₹63–96 lakh.',
        ],
        bullets: [
          'Ask the landlord what the building provides: ceiling grid, air conditioning, fire systems, power backbone.',
          'Ask the building management about fit-out rules, working hours and goods movement, which differ from building to building.',
          'Plan the IT cabling and commissioning dates into the schedule, because they often decide the real opening day.',
        ],
      },
      {
        heading: 'Small professional offices',
        paragraphs: [
          'A chartered accountant, law firm, consultancy or architect’s studio has a different brief. The space is smaller, the headcount lower and the need for private rooms higher. Money goes to reception, one or two enclosed cabins, a client meeting room, document storage and acoustic privacy rather than to rows of identical desks.',
          'Cabins need about 100–150 sq ft each, so even a small suite gives a large share of its area to private rooms. Partitions, doors, ceilings and lighting per sq ft can therefore be a bigger part of the specification, so check which grade your cabin count pushes you towards.',
          'Worked examples for 1,000 sq ft. Economy: 1,000 × ₹1,200 is ₹12 lakh and 1,000 × ₹1,800 is ₹18 lakh. Mid-range: 1,000 × ₹1,800 is ₹18 lakh and 1,000 × ₹2,600 is ₹26 lakh. Add services if the unit is a bare shell.',
        ],
      },
      {
        heading: 'Totals at a glance',
        paragraphs: [
          'The totals below are simple arithmetic on the per sq ft bands. They exclude the ₹300–600 per sq ft services allowance, so add it if the building does not provide the infrastructure.',
        ],
        table: {
          headers: ['Carpet area', 'Economy', 'Mid-range', 'Premium'],
          rows: [
            ['1,000 sq ft', '₹12–18 lakh', '₹18–26 lakh', '₹26–35 lakh'],
            ['2,000 sq ft', '₹24–36 lakh', '₹36–52 lakh', '₹52–70 lakh'],
            ['3,000 sq ft', '₹36–54 lakh', '₹54–78 lakh', '₹78–105 lakh'],
            ['5,000 sq ft', '₹60–90 lakh', '₹90–130 lakh', '₹130–175 lakh'],
          ],
        },
        callout:
          'Premium totals use ₹3,500 as the upper figure; premium offices can go above it.',
      },
      {
        heading: 'Where costs hide',
        bullets: [
          'Services: air conditioning, fire safety and data cabling are the largest line items a lease can leave to the tenant.',
          'Restoration: some leases require the space to be returned to its original state at exit.',
          'Furniture: workstations, chairs and storage may or may not be in the per sq ft figure, so ask.',
          'Approvals: building management and, depending on use, other bodies may need to approve drawings, so confirm requirements with them.',
          'Downtime: a late fit-out can mean paying rent on a space you cannot use.',
        ],
      },
      {
        heading: 'Choosing a grade for your office',
        paragraphs: [
          'Economy is a sound choice for a team that is mostly at desks and needs reliable furniture, even lighting and simple meeting rooms. Mid-range makes sense when clients visit often or when recruiting matters, because the reception, brand wall and acoustic treatment are what visitors see. Premium is for offices where the space is part of the product, such as a client-facing studio.',
          'It is common to mix grades. Spend at mid-range or premium on the reception and meeting rooms, and keep the open floor at economy. That is usually a better use of money than raising the whole office by one grade.',
          'Acoustics deserve a specific mention. Open floors are noisy and cabins that look private but leak sound frustrate people quickly, so ask what the ceiling and partition specification does for sound before approving the drawings.',
        ],
      },
      {
        heading: 'Timeline and how we work',
        paragraphs: [
          'Most 2,000–5,000 sq ft offices are completed within 6–10 weeks of design approval, and we aim the schedule at your lease commencement and IT commissioning dates. Work starts with a free consultation and site measurement, then an itemised estimate and 3D visualisation, also complimentary.',
          'Our head office and workshop are in Tangra, Kolkata, so joinery and workstations for Kolkata offices are made locally.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does an office interior cost per sq ft in Kolkata?',
        answer:
          'On our Kolkata baseline it is about ₹1,200–3,500 per sq ft of carpet area. Economy is roughly ₹1,200–1,800, mid-range ₹1,800–2,600 and premium ₹2,600–3,500 and above. Services such as HVAC, fire safety and data cabling may add ₹300–600 per sq ft if the building does not provide them.',
      },
      {
        question: 'What does a 2,000 sq ft office cost?',
        answer:
          'Multiply the area by the per sq ft band: 2,000 sq ft comes to ₹24–36 lakh at economy (₹1,200–1,800), ₹36–52 lakh at mid-range (₹1,800–2,600) and ₹52–70 lakh at premium (₹2,600–3,500), before any services allowance of ₹300–600 per sq ft for a bare shell. The final figure depends on the cabins, meeting rooms and reception in your brief.',
      },
      {
        question:
          'Is an IT office more expensive than a small professional office?',
        answer:
          'Total cost is higher because the area is larger, but per sq ft it depends on the grade and specification you choose. IT floors spend on density, meeting rooms and services; small professional offices spend on private cabins, reception and storage. Compare offices by grade and scope rather than by industry label.',
      },
      {
        question: 'How long does an office fit-out take?',
        answer:
          'Most 2,000–5,000 sq ft offices finish within 6–10 weeks of design approval. The schedule should include building approvals, material orders, civil and services work, partitions and ceilings, joinery and workstations, then IT commissioning and snagging. Align it with your lease start and cabling dates.',
      },
      {
        question: 'What should I ask the landlord before budgeting?',
        answer:
          'Ask what the building supplies: ceiling grid, air conditioning, fire systems, power and data. Ask about fit-out rules, working hours, goods lifts and any restoration obligation at lease end. These answers can shift the budget by ₹300–600 per sq ft in services alone.',
      },
      {
        question: 'Does Silver Storey design offices in Kolkata?',
        answer:
          'Yes. We design and execute offices from about 1,000 sq ft upwards, with workstation layouts, cabins, meeting rooms, reception and acoustics. Consultation, site measurement, the itemised estimate and 3D visualisation are complimentary, and joinery is made in our own Tangra workshop.',
      },
    ],
    related: [
      'office-interior-design-guide',
      'interior-design-cost-in-kolkata',
      'how-to-read-an-interior-design-quote',
      'interior-design-cost-in-india',
    ],
  },
  {
    slug: 'modular-kitchen-cost-in-kolkata',
    title: 'Modular Kitchen Cost in Kolkata: Layouts and an Example',
    description:
      'Modular kitchen cost in Kolkata by layout and material, with a worked example of how a quote is built. From ₹1.4 lakh, 10-year warranty.',
    category: 'modular-kitchen',
    tags: [
      'modular kitchen cost Kolkata',
      'kitchen design Kolkata',
      'L-shaped kitchen',
      'kitchen materials',
      'Kolkata kitchen price',
    ],
    publishedAt: '2026-12-02',
    author: AUTHOR,
    keyTakeaways: [
      'A modular kitchen in Kolkata costs about ₹1.4–4.5 lakh on our baseline; compact laminate kitchens start near ₹1.4 lakh and large island kitchens in PU or veneer can go beyond ₹6 lakh.',
      'Layout decides how much cabinet you need, and finish grade decides how much each unit costs.',
      'Kolkata humidity makes BWP plywood for the carcass and stainless-steel accessories the safe choice.',
      'Countertops and appliances carry their own manufacturer warranties and are not part of our 10-year modular warranty.',
    ],
    sections: [
      {
        paragraphs: [
          'A modular kitchen in Kolkata typically costs about ₹1.4–4.5 lakh on Silver Storey’s baseline, starting near ₹1.4 lakh for a compact 8–10 ft L-shaped kitchen in laminate. Large U-shaped or island kitchens in PU or veneer can go beyond ₹6 lakh.',
          'This guide is about Kolkata kitchens specifically: how layout, material and finish grade interact, which choices suit a humid climate and a cooking style heavy on frying and tempering, and a worked example showing how a quote is built. Figures are indicative baselines, not quotes. Our general kitchen cost guide covers the wider picture.',
        ],
      },
      {
        heading: 'Cost by finish grade',
        paragraphs: [
          'The estimator places three grades inside the ₹1.4–4.5 lakh band. The band is ₹3.1 lakh wide. Essential takes the lowest 30%, premium the next 35%, luxury the top 35%.',
        ],
        table: {
          headers: ['Grade', 'What it typically means', 'Indicative range'],
          rows: [
            [
              'Essential',
              'BWP ply carcass, laminate shutters, standard hardware',
              '₹1.4 – 2.33 lakh',
            ],
            [
              'Premium',
              'Acrylic or PU shutters, Hettich or Ebco soft-close hardware, better accessories',
              '₹2.33 – 3.4 lakh',
            ],
            [
              'Luxury',
              'Veneer, stone, glass, bespoke joinery, imported fittings',
              '₹3.4 – 4.5 lakh',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Arithmetic: ₹1.4 lakh plus 30% of ₹3.1 lakh is ₹2.33 lakh; ₹1.4 lakh plus 65% of ₹3.1 lakh is about ₹3.4 lakh.',
          'The estimator band is for a typical flat kitchen. Large U-shaped or island kitchens in PU or veneer, with tall units and heavy accessories, can exceed it and may go beyond ₹6 lakh.',
        ],
      },
      {
        heading: 'Layouts and what they mean for cost',
        paragraphs: [
          'Layout is chosen by the room, not the budget, and longer runs and more tall units generally mean more cabinet and more cost. We plan straight, parallel, L-shaped, U-shaped and island kitchens; an island needs at least about 10 × 12 ft of floor.',
          'Our kitchen layouts guide compares the five in detail, including what each suits and what to watch for.',
        ],
      },
      {
        heading: 'Materials that suit a humid city',
        paragraphs: [
          'Kolkata’s humidity and long monsoon make the carcass the part not to economise on. We recommend BWP (boiling water proof) plywood for the carcass, or HDHMR for shutters and wet-area cabinets, and we avoid plain MDF and particle board in kitchens because they swell when damp. Baskets and accessories in SS-304 stainless steel resist corrosion in a steamy room.',
          'Shutter finish is a matter of taste and budget. Laminate is the most economical shutter finish, acrylic gives a high-gloss look, PU a smooth painted finish and veneer a natural-wood surface. Hardware from Hettich or Ebco brings soft-close hinges and channels with their own manufacturer warranties.',
        ],
        bullets: [
          'Countertops are specified for Bengali home cooking: quartz, granite or Dekton, with a full-height backsplash for easy cleaning.',
          'Chimney and hob position are planned together; our Bengali kitchen guide covers ventilation, chimney choice and everyday Bengali cooking in detail.',
          'Leave a ventilation path for the room as well as the chimney.',
        ],
      },
      {
        heading: 'Worked example: a 10 × 8 ft L-shaped kitchen',
        paragraphs: [
          'Take a typical flat kitchen with an L-shaped layout at premium finish, with acrylic shutters, Hettich soft-close hardware, a tall pantry unit and a corner solution. The estimator’s premium range for a kitchen is ₹2.33–3.4 lakh.',
          'Add electrical rework and lighting (8% of base) for new points and under-cabinet lighting: ₹2.33 lakh × 0.08 is about ₹0.19 lakh, and ₹3.4 lakh × 0.08 is about ₹0.27 lakh. Add civil changes (12%) for plumbing relocation and wall tiling: ₹2.33 lakh × 0.12 is about ₹0.28 lakh, and ₹3.4 lakh × 0.12 is about ₹0.41 lakh.',
          'The total is therefore about ₹2.8–4.1 lakh. A tighter budget moves the example to essential grade (₹1.4–2.33 lakh before add-ons), while a larger room or heavier spec moves it up.',
        ],
        table: {
          headers: ['Line', 'Low', 'High'],
          rows: [
            ['Premium kitchen base', '₹2.33 lakh', '₹3.4 lakh'],
            ['Electrical and lighting (8%)', '₹0.19 lakh', '₹0.27 lakh'],
            ['Civil changes (12%)', '₹0.28 lakh', '₹0.41 lakh'],
            ['Indicative total', '₹2.8 lakh', '₹4.1 lakh'],
          ],
        },
        callout:
          'The example is arithmetic on baselines, not a quote. Wall conditions, appliance sizes and accessories change the real figure.',
      },
      {
        heading: 'Decisions that change the price most',
        numbered: [
          'Shutter finish: laminate to acrylic to PU to veneer is the biggest single step up.',
          'Tall units and pantry pull-outs: they add useful storage and add cost.',
          'Accessories: corner carousels, cutlery organisers and baskets are priced per item.',
          'Countertop material: quartz, granite and Dekton differ in price and are covered by their own manufacturers, not our modular warranty.',
          'Civil work: moving the sink, gas or exhaust adds plumbing and tiling.',
        ],
        paragraphs: [
          'Ask for an itemised quote so each of these appears as its own line. Then you can decide where to spend and where to hold back.',
        ],
      },
      {
        heading: 'Checklist before you sign a kitchen quote',
        bullets: [
          'Is the carcass material named, with thickness and brand, for every unit?',
          'Are the shutter finish and the hardware brand written against each line?',
          'Are the countertop, backsplash, chimney and hob included or left to you?',
          'Is plumbing and electrical relocation priced as its own line?',
          'Are accessories listed one by one, with quantities?',
          'Who is responsible for the wall tiling behind the cabinets?',
        ],
        paragraphs: [
          'A kitchen is the room where small omissions turn into large arguments, because the work is a mix of manufacturing, plumbing, electrical and stone. Ask for the specification in writing, line by line, and compare quotes on the same list. Two kitchen quotes that look ₹50,000 apart often differ by a countertop or by the finish of the inside of the cabinets.',
        ],
      },
      {
        heading: 'Time, warranty and what you receive',
        paragraphs: [
          'Manufacturing takes 3 to 4 weeks in our workshop and installation 3 to 5 days on site, so most kitchens are complete within 30 to 45 days of design approval. Modular components and workmanship carry a 10-year warranty; appliances, countertops and fittings carry the manufacturer’s own. Consultation, measurement, the itemised estimate and 3D visualisation are complimentary.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the starting price of a modular kitchen in Kolkata?',
        answer:
          'Our compact straight or L-shaped kitchens in laminate start from about ₹1.4 lakh. On our estimator, premium finishes with acrylic shutters and better accessories run about ₹2.33–3.4 lakh, and luxury about ₹3.4–4.5 lakh. Large U-shaped or island kitchens in PU or veneer can go beyond ₹6 lakh.',
      },
      {
        question: 'Which kitchen layout is best for a Kolkata flat?',
        answer:
          'It depends on the room. L-shaped suits most 8–12 ft kitchens, parallel suits narrow rooms, U-shaped gives more storage in larger rooms and an island needs about 10 × 12 ft. We recommend a layout after measuring the room and learning how you cook.',
      },
      {
        question: 'Which material should I choose for a humid climate?',
        answer:
          'BWP plywood for the carcass and HDHMR for shutters and wet-area cabinets, with stainless-steel accessories. We avoid plain MDF and particle board in kitchens because they swell with moisture. Good ventilation and a well-sized chimney also protect the cabinets from steam, grease and the long Kolkata monsoon.',
      },
      {
        question: 'How long does a modular kitchen take?',
        answer:
          'Manufacturing takes 3 to 4 weeks in our Tangra workshop and installation 3 to 5 days on site. Most kitchens are therefore complete within 30 to 45 days of design approval, provided that any plumbing, wall or tiling work at the site is ready when the cabinets arrive for installation.',
      },
      {
        question: 'Does the warranty cover the countertop and appliances?',
        answer:
          'No. The 10-year warranty covers modular cabinets, shutters, drawers, panels, hardware and accessories, and the workmanship of their installation. Countertops, appliances and fittings are third-party products and carry their manufacturer’s warranty. Damage from misuse, moisture or harsh cleaners is excluded.',
      },
      {
        question: 'Can I get a quote before paying anything?',
        answer:
          'Yes. Consultation, site measurement, the itemised estimate and 3D visualisation are complimentary, so you can see the full scope and cost first. A small booking token unlocks detailed design development, and the 50% advance falls due at contract signing, after you approve the design.',
      },
    ],
    related: [
      'modular-kitchen-cost-guide',
      'bengali-kitchen-design-ventilation-chimney-fish-mustard-oil',
      'modular-kitchen-layouts-guide',
      'plywood-vs-hdhmr-vs-mdf',
      'laminate-vs-acrylic-vs-pu-vs-veneer',
    ],
  },
];
