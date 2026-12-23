import type { Article } from '../types';

const AUTHOR = 'Silver Storey';

/** Siliguri guides, set one: cost, choosing a studio, kitchens, new apartments. */
export const SILIGURI_A_ARTICLES: Article[] = [
  {
    slug: 'interior-design-cost-in-siliguri',
    title: 'Interior Design Cost in Siliguri: 2BHK, 3BHK and 4BHK',
    description:
      'Interior design cost in Siliguri starts from Kolkata baselines of ₹5.5–12 lakh (2BHK), ₹8–18 lakh (3BHK) and ₹14–35 lakh (4BHK), plus itemised travel.',
    category: 'cost-guides',
    tags: [
      'interior design cost Siliguri',
      '2BHK interior cost Siliguri',
      '3BHK interior cost Siliguri',
      '4BHK interior cost Siliguri',
      'Siliguri home interiors',
    ],
    publishedAt: '2026-12-05',
    author: AUTHOR,
    priceNote:
      'All rupee figures are indicative Kolkata baselines from the Silver Storey price book. The Siliguri travel lines are quoted separately after a site measurement.',
    keyTakeaways: [
      'For Siliguri we start from the same Kolkata baselines: ₹5.5–12 lakh for a 2BHK, ₹8–18 lakh for a 3BHK and ₹14–35 lakh for a 4BHK or duplex.',
      'Transport of the modular units and travel for the installation team are written as their own lines, not folded into rates, so you can see exactly what distance adds.',
      'Finish grade and add-ons move the total more than distance does. Across the 3BHK band the gap between the lowest essential and highest luxury figure is ₹10 lakh (₹18 lakh minus ₹8 lakh).',
      'Only a measured, itemised estimate is a price. Everything below is a planning range.',
    ],
    sections: [
      {
        paragraphs: [
          'A full-home interior for a Siliguri flat starts from the same indicative Kolkata baselines we use everywhere: ₹5.5–12 lakh for a 2BHK, ₹8–18 lakh for a 3BHK and ₹14–35 lakh for a 4BHK or duplex. What is different is that moving finished units from our Tangra workshop to Siliguri and sending an installation team there are costs we list separately.',
          'We are a Kolkata studio. We do not have an office, showroom or team in Siliguri, and we do not pretend the work costs the same to deliver as a job across town. This guide shows the baseline, how finish grade and add-ons build on it, and what the extra lines on a Siliguri quote are for.',
        ],
      },
      {
        heading: 'The baseline before any Siliguri lines',
        paragraphs: [
          'Our price book is built on Kolkata figures and the estimator uses them without a city multiplier. The ranges below cover turnkey execution of the usual scope: modular kitchen, wardrobes, living-room units, false ceilings, lighting and finishes. Design, site measurement and 3D visualisation are free.',
        ],
        table: {
          headers: ['Home type', 'Typical carpet area', 'Kolkata baseline'],
          rows: [
            ['2BHK', '700–1,000 sq ft', '₹5.5 – 12 lakh'],
            ['3BHK', '1,100–1,800 sq ft', '₹8 – 18 lakh'],
            ['4BHK / duplex', '1,800–3,000 sq ft', '₹14 – 35 lakh'],
          ],
        },
        callout:
          'Treat these as the cost of the interior itself. Siliguri adds separate lines for transport and travel, covered below.',
      },
      {
        heading: 'Finish grade does most of the work',
        paragraphs: [
          'Inside each band the estimator places three grades. Essential takes the lowest 30% of the range, premium the next 35% and luxury the top 35%. For a 2BHK the band is ₹6.5 lakh wide (₹12 lakh minus ₹5.5 lakh), so essential ends at ₹5.5 lakh plus 30% of ₹6.5 lakh, which is about ₹7.45 lakh.',
          'Here are the results for all three home types. In practice a family chooses grade room by room: a premium kitchen with essential bedroom wardrobes is common.',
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
      },
      {
        heading: 'Add-ons that are not in the base',
        paragraphs: [
          'Four items sit outside the base and are priced as a share of it: painting and wall finishes at about 6%, electrical rework and lighting at about 8%, civil changes at about 12% and loose furniture at about 10%. In a Siliguri flat you may want some of them and not others. A new apartment often needs electrical points added but little civil work, while an older house may need the reverse.',
          'Two worked examples, both on Kolkata baselines. A 2BHK at essential grade with electrical rework: ₹5.5 lakh × 1.08 is about ₹5.94 lakh, and ₹7.45 lakh × 1.08 is about ₹8.05 lakh. A 4BHK at premium grade with civil changes: ₹20.3 lakh × 1.12 is about ₹22.74 lakh, and ₹27.65 lakh × 1.12 is about ₹30.97 lakh.',
        ],
      },
      {
        heading: 'What changes for Siliguri: the logistics lines',
        paragraphs: [
          'Kolkata is roughly 560 km from Siliguri by road. Our modular units are cut, edge-banded and finished in the Tangra workshop, packed and trucked north. An installation team travels with them or follows, and works on your site until handover. None of that exists on a Kolkata job in the same form, so we list it.',
          'A Siliguri estimate therefore has the base interior price first and then separate lines for the items below. We do not publish one fixed figure for them, because they depend on the volume of units, the floor you live on, whether there is a lift, how long the team is on site and when the road is easy to use.',
        ],
        table: {
          headers: ['Line on the quote', 'What it covers', 'What moves it'],
          rows: [
            [
              'Transport of units',
              'Packing and trucking the factory-made units and hardware from Tangra',
              'Number of rooms, kitchen size, volume of tall units',
            ],
            [
              'Installation team travel',
              'Travel and stay for the team that assembles and fits on site',
              'Days on site, team size, scope of work',
            ],
            [
              'Planned site visits',
              'Measurement and any later check visits arranged in advance',
              'How many visits the design needs',
            ],
            [
              'Handling at your building',
              'Lift protection, carrying and storage as your building requires',
              'Floor, lift access, society rules',
            ],
          ],
        },
      },
      {
        heading: 'Why we itemise instead of adding a percentage',
        paragraphs: [
          'A flat uplift hides what you are paying for. If a 3BHK has a compact kitchen and only two wardrobes, the truck is smaller and the team stays fewer days than for a 4BHK with a long run of tall units. Separate lines let you compare our quote with a local carpenter’s fairly, and let you remove or change an item and see the effect.',
          'It also keeps the interior rates honest. The kitchen is priced as a kitchen, the wardrobes as wardrobes and the journey as a journey.',
        ],
      },
      {
        heading: 'Conditions that shape the specification',
        paragraphs: [
          'Siliguri sees heavy monsoon rain and a lot of humidity, and winters are mild. That points toward moisture-resistant boards in kitchens and bathrooms, sealed edges and good ventilation behind tall units. These are the same principles we use in Kolkata, applied with care, and they are part of the ordinary specification rather than a surcharge.',
          'The city is also in a high-seismic region. We are not structural engineers and do not give structural advice. For anything that touches a wall, a column or a beam, ask a qualified structural engineer. Tall units and heavy wall-hung items are fixed carefully into suitable walls, and we will tell you if a wall looks unsuitable and needs checking.',
        ],
      },
      {
        heading: 'How to get a real number',
        numbered: [
          'Send us your floor plan and the rooms you want done. A free consultation costs nothing.',
          'We plan a site visit in advance and measure. Measurement is free.',
          'You receive an itemised estimate and 3D views, with the travel lines shown separately.',
          'If you want to go ahead, a small booking token unlocks the detailed design.',
          'Delivery is within 45 days of design sign-off, backed by a 10-year warranty on modular components and workmanship.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does interior design cost in Siliguri?',
        answer:
          'As an indicative baseline, a full home costs ₹5.5–12 lakh for a 2BHK, ₹8–18 lakh for a 3BHK and ₹14–35 lakh for a 4BHK or duplex, by finish grade. Siliguri adds itemised lines for moving the units and sending the team. The itemised estimate is the real price.',
      },
      {
        question: 'Are Siliguri prices higher than Kolkata prices?',
        answer:
          'The interior itself is priced from the same Kolkata baselines. The difference is two itemised lines: trucking the modular units from our Tangra workshop and the installation team’s travel. Their size depends on your scope and building, so we quote them after measurement instead of using a fixed uplift.',
      },
      {
        question: 'Does Silver Storey have an office in Siliguri?',
        answer:
          'No. Our head office and workshop are in Tangra, Kolkata. We serve Siliguri from Kolkata, with site visits planned in advance, modular units trucked in and an installation team that travels. We tell you this early so you can judge the arrangement against local alternatives.',
      },
      {
        question: 'What is the delivery time for a Siliguri home?',
        answer:
          'Delivery is within 45 days of design sign-off. Because Siliguri is roughly 560 km from our Tangra workshop, we confirm the delivery window for your building before you commit, with some allowance for monsoon weather.',
      },
      {
        question: 'Is the free consultation really free for Siliguri?',
        answer:
          'Yes. Free measurement and an itemised estimate come first, along with the consultation and 3D views; the booking token only comes when you want detailed design. Siliguri site visits are planned in advance so measurement can be arranged efficiently.',
      },
      {
        question: 'What warranty applies to work in Siliguri?',
        answer:
          'The 10-year warranty on modular components and workmanship applies to Siliguri work. Under its terms, labour, installation and transport charges on a claim are not covered, nor are normal wear and tear, damage from misuse, moisture or harsh cleaners, or third-party products such as appliances, countertops and fittings. Read the written terms with your estimate.',
      },
    ],
    related: [
      'interior-design-cost-in-durgapur',
      'interiors-new-apartments-pradhan-nagar-sevoke-road-matigara',
      'renovating-older-siliguri-house-bungalow-scope-budget',
    ],
  },
  {
    slug: 'interiors-new-apartments-pradhan-nagar-sevoke-road-matigara',
    title: 'Siliguri New Flat Interiors: Pradhan Nagar to Matigara',
    description:
      "Buying a new flat in Siliguri's Pradhan Nagar, Sevoke Road or Matigara? Plan handover checks, work sequence, lift access and building rules early.",
    category: 'city-guides',
    tags: [
      'Pradhan Nagar interior design',
      'Sevoke Road apartment interiors',
      'Matigara flat interiors',
      'new apartment interiors Siliguri',
      'Siliguri handover checklist',
    ],
    publishedAt: '2026-12-10',
    author: AUTHOR,
    keyTakeaways: [
      'Plan interiors before possession: measure the flat, check the handover condition, and sequence electrical, civil and finishing work ahead of any furniture.',
      'New apartments are often handed over as bare shells, so budget for ceilings, lighting, kitchen and wardrobes, not only furniture.',
      'Ask your housing association about delivery hours, lift protection, deposits and worker lists before dates are fixed.',
      'Because modular units are made in Kolkata and trucked in, a clear site schedule matters more than usual.',
    ],
    sections: [
      {
        paragraphs: [
          'If you have bought a new apartment in the Pradhan Nagar, Sevoke Road or Matigara area, the main planning task is to sequence the work: check the flat at handover, settle the layout, finish the wet and electrical work, and only then deliver kitchen and wardrobe units. Doing it in that order avoids damaged cabinets and repeat work.',
          'These three areas are among Siliguri’s well-known addresses, and the apartments there vary a great deal from one building to the next. So we do not describe any particular complex. We cover what any new-apartment owner should do, and which questions to put to the builder or housing association. We do not have an office or team in Siliguri; we plan site visits in advance from Kolkata.',
        ],
      },
      {
        heading: 'Three areas, three different journeys',
        paragraphs: [
          'Where you live changes how the work reaches you, even if the flat is similar inside.',
        ],
        table: {
          headers: ['Area', 'What to think about'],
          rows: [
            [
              'Pradhan Nagar',
              'A well-known Siliguri address. Whatever the building, ask about lane width, truck parking and whether there is a service lift.',
            ],
            [
              'Sevoke Road',
              'A well-known road that is often busy, so agree the truck’s arrival window with the housing association and transporter.',
            ],
            [
              'Matigara',
              'A well-known address where buildings vary in age and completion. Check common areas, lifts and water supply before the team arrives.',
            ],
          ],
        },
      },
      {
        heading: 'At handover: check before you design',
        paragraphs: [
          'Walk the flat with a notebook before you finalise any layout. Our measurement visit records dimensions, but you should record condition, because handover is the time to raise defects. Photograph each defect with the date and send the pictures to the builder in writing.',
          'In Siliguri, look hardest at damp patches, window and door sealing against heavy rain, and bathroom and balcony waterproofing. Our handover-to-move-in checklist has the full list.',
        ],
      },
      {
        heading: 'A sensible order of work',
        paragraphs: [
          'Interiors fail when the carpenter arrives before the electrician has finished. This order keeps expensive items safe.',
        ],
        numbered: [
          'Layout and 3D design: decide where the kitchen, wardrobes, TV wall and pooja space go, and where every point and light is needed.',
          'Civil and plumbing changes: any new partitions, tile work or fixture shifts happen first.',
          'Electrical rework and false-ceiling framing: conduits, points and ceiling work are done while walls are open.',
          'Painting preparation and flooring finishing: allow the surfaces to dry. In a humid climate, dry time matters.',
          'Delivery and installation of modular units: kitchen, wardrobes and wall units are fitted into a clean, dry flat.',
          'Final painting touch-ups, lighting, loose furniture and cleaning.',
        ],
      },
      {
        heading: 'What a new Siliguri flat usually needs',
        paragraphs: [
          'New apartments are often handed over as shells with basic finishes. That generally leaves you to plan the kitchen, wardrobes, ceilings, lighting and wall treatments. A typical scope for a 2BHK has an indicative Kolkata baseline of ₹5.5–12 lakh, and a 3BHK ₹8–18 lakh, depending on finish grade. The Siliguri travel lines are shown separately.',
          'If money is tight, do not spread it thinly over everything. Build the kitchen and the main wardrobes first, since those need factory-made units and careful fitting. Furniture and décor can follow over time. The move-in side, including snag lists, is in our handover-to-move-in checklist.',
        ],
      },
      {
        heading: 'Rules to check with your building',
        paragraphs: [
          'Every housing association sets its own rules, and we cannot tell you what yours are. Ask the managing committee, in writing, about drilling hours, truck entry, lift protection, deposits and debris, and share the answers with your designer before the estimate is final. Our guide to housing society permission has the detail.',
        ],
        callout:
          'For any change to walls, columns or beams, ask a qualified structural engineer. Siliguri is in a high-seismic region and this is not a place to guess.',
      },
      {
        heading: 'Weather and timing',
        paragraphs: [
          'Siliguri gets heavy monsoon rain and humidity. Wet weather slows paint and plaster drying and can slow trucks on the road north, so try to finish plastering, tiling and painting in drier months and bring the modular units only once the flat is dry. Check window frames and balcony doors for seals before the rains. Winters are mild, so a cold flat is rarely the issue.',
          'Our units are made in Tangra and travel roughly 560 km by road, so the schedule should name the delivery date range, the lift booking and the days our installation team is on site. Delivery is within 45 days of design sign-off, and we confirm the window for your building before you commit. In a high-seismic region, tall wardrobes and heavy wall units should be fixed to suitable walls; if a wall looks doubtful, we say so.',
        ],
      },
    ],
    faqs: [
      {
        question:
          'When should I start interiors for a new apartment in Siliguri?',
        answer:
          'Start the design before possession, if the builder allows measurement, so that the layout is settled early. Physical work usually begins after handover. Doing consultation, measurement, estimate and 3D design in advance means that orders can go to the workshop soon after you take the keys.',
      },
      {
        question: 'Do I need permission from the housing association?',
        answer:
          'Many associations require notice or approval for interior work, and the rules differ between buildings. Ask your managing committee in writing about hours, lift use, deposits and restrictions. Do not rely on what a neighbour remembers, and share the rules with your designer before fixing dates.',
      },
      {
        question:
          'Is a Kolkata studio practical for a Matigara or Pradhan Nagar flat?',
        answer:
          'It can be, if visits and delivery are planned. We measure on a visit arranged in advance, make units in Tangra and send an installation team. With no Siliguri office, we agree dates carefully. Transport and travel are itemised separately on your estimate.',
      },
      {
        question: 'What should I do first in a bare-shell apartment?',
        answer:
          'Check the flat at handover for damp, cracks, waterproofing and electrical capacity. Then settle the layout, and finish civil, plumbing and electrical work before the kitchen and wardrobes arrive. A clean, dry flat protects the units and keeps the schedule short.',
      },
      {
        question: 'How much will interiors for my new flat cost?',
        answer:
          'As indicative Kolkata baselines, a 2BHK is ₹5.5–12 lakh and a 3BHK ₹8–18 lakh, by finish grade, with add-ons such as electrical and civil work extra. For Siliguri, the travel lines are separate. Your itemised estimate gives the actual cost.',
      },
      {
        question: 'Can I do the kitchen first and the rest later?',
        answer:
          'Yes. Many clients begin with the kitchen and wardrobes and add other rooms later. Plan the electrical points and ceilings for the whole flat at the start, so later work does not mean opening finished walls. Room-wise packages are priced separately.',
      },
    ],
    related: [
      'compare-interior-design-companies-kolkata',
      'renovating-older-siliguri-house-bungalow-scope-budget',
      'office-showroom-interiors-siliguri-trading-business',
    ],
  },
];
