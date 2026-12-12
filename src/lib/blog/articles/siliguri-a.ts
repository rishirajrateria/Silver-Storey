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
      'choose-interior-designer-siliguri-kolkata-studio',
      'modular-kitchen-in-siliguri-guide',
      'interior-design-cost-in-kolkata',
    ],
  },
  {
    slug: 'choose-interior-designer-siliguri-kolkata-studio',
    title: 'Choosing an Interior Designer in Siliguri from Kolkata',
    description:
      'Hiring a Kolkata studio for a Siliguri home can work well if you ask the right questions about visits, delivery and installation. Here is what to check.',
    category: 'planning-process',
    tags: [
      'interior designer Siliguri',
      'Kolkata interior designer Siliguri project',
      'hire interior designer remotely',
      'Siliguri interior design process',
      'site visits and delivery',
    ],
    publishedAt: '2026-12-06',
    author: AUTHOR,
    keyTakeaways: [
      'A Kolkata studio can handle a Siliguri home if it is open about who visits, who installs, how units arrive and what each of those costs.',
      'Ask for the visit plan, the installation arrangement and the warranty terms in writing before you pay anything beyond a small token.',
      'Judge the studio on its estimate, its 3D design and how it answers hard questions, not on a promise of constant presence.',
      'Be wary of any firm that cannot say where the work is made and who actually fits it.',
    ],
    sections: [
      {
        paragraphs: [
          'You can hire an interior designer based in Kolkata for a Siliguri home, but you should expect an arrangement that differs from hiring someone in the next lane. The designer measures on a planned visit, the units are made at the studio’s workshop and trucked in, and an installation team travels. If a studio explains all of that plainly and puts it in writing, the model can work. If it stays vague, move on.',
          'We are such a studio, so we will be direct about it. Silver Storey is based in Tangra, Kolkata, with an in-house workshop. We have no office, showroom or team in Siliguri. The questions below are the ones we would want a client to ask us.',
        ],
      },
      {
        heading: 'What a distance arrangement really looks like',
        paragraphs: [
          'Local designers can pop round on a weekday. A distant studio cannot, so the work is organised around fewer, better-prepared contacts. Most of the design happens through plans, photographs and video calls, and the physical visits are planned in advance and used for the jobs that need them.',
        ],
        table: {
          headers: [
            'Stage',
            'How it usually works at a distance',
            'What you should see',
          ],
          rows: [
            [
              'Brief and consultation',
              'Call or video, with plans and photographs shared',
              'A written summary of what you asked for',
            ],
            [
              'Site measurement',
              'A planned visit to measure every wall, opening and service point',
              'A dated visit and a measured drawing afterwards',
            ],
            [
              'Estimate and 3D design',
              'Prepared at the studio from the measurements',
              'Itemised estimate, 3D views and clear lines for travel',
            ],
            [
              'Making',
              'Modular units are produced at the studio’s workshop',
              'A named workshop and a production plan',
            ],
            [
              'Delivery and installation',
              'Units are trucked in and an installation team fits them on site',
              'A delivery window and a site schedule',
            ],
            [
              'After handover',
              'Warranty claims handled under written terms',
              'Written warranty terms and a clear way to report a fault',
            ],
          ],
        },
      },
      {
        heading: 'Questions to ask before you commit',
        paragraphs: ['Put these to every studio you consider, local or not.'],
        numbered: [
          'Who will measure my flat, and on what date? Measurement errors are a common cause of fitting problems, so this should be a planned visit by someone who can read the drawings.',
          'Where are the units made? A studio with its own workshop controls quality and timing. One that outsources everything may not be able to fix a fault quickly.',
          'Who installs, and do they travel from the studio? Ask whether the installers are the studio’s own team or hired locally at the last minute.',
          'What is on the quote for transport and travel? These should be separate lines. If a studio says there is no extra cost for distance, ask how it is recovered.',
          'What happens if a panel arrives damaged or a measurement was off? You want to hear a process, not a reassurance.',
          'What does the warranty cover, for how long and how do I claim it? Ask to see it in writing.',
          'How many site visits are included, and what happens if I want an extra check?',
        ],
      },
      {
        heading: 'Warning signs',
        bullets: [
          'A designer who promises to be on site daily from another city.',
          'No itemisation: one lump sum with no breakdown of kitchen, wardrobes, ceilings and travel.',
          'A request for a large advance before any measurement or 3D design.',
          'Photographs of past work with no explanation of which were theirs or what was done.',
          'Pressure to decide quickly because a rate is about to change.',
        ],
      },
      {
        heading: 'How delivery and installation are best planned',
        paragraphs: [
          'Siliguri’s monsoon is heavy, and a truck on a long road is exposed to it. Ask how units are packed against moisture and when the studio prefers to schedule delivery. A sensible plan puts the delivery window after your painting, flooring and electrical rework are dry and finished, so the units are not stored in a damp room.',
          'Check your building’s rules too. Many apartment complexes limit when lifts and service entrances can be used, and some ask for a deposit or notice for interior work. These rules differ from one building to another, so ask your own housing association or managing committee and give the result to your studio before the estimate is final.',
        ],
      },
      {
        heading: 'What a good Siliguri brief contains',
        paragraphs: [
          'Distance makes a clear brief more valuable. Send the registered floor plan if you have it, photographs of each room including ceiling and window details, and a list of what you must keep. Say who in the family decides, who will be at the flat on visit days and when you can move out or live around the work.',
          'Add a rough budget. A studio that knows your range can say honestly whether the scope fits it. We use our indicative Kolkata baselines to do that, and then tell you which lines depend on the site.',
        ],
      },
      {
        heading: 'How we work with Siliguri clients',
        paragraphs: [
          'Free measurement and an itemised estimate come first; the booking token only comes when you want detailed design. We take up Siliguri projects through site measurement, a dedicated project manager, supervised execution teams and photo and video progress updates, and every design is approved in 3D before work begins. Units are made in the Tangra workshop and delivery is within 45 days of design sign-off. The warranty is 10 years on modular components and workmanship.',
          'If another studio offers you something that fits your family better, take it. Our aim is that you can compare us on facts.',
        ],
      },
    ],
    faqs: [
      {
        question:
          'Can a Kolkata interior designer handle a project in Siliguri?',
        answer:
          'Yes, if the studio plans visits properly, makes its units in a workshop it controls and sends an installation team that it manages. Ask for the visit plan, the installation arrangement and the cost of each in writing. Vagueness on those points is the real risk, not the distance itself.',
      },
      {
        question: 'How many site visits will there be?',
        answer:
          'At minimum one planned visit for measurement, then the installation period, when the team is on site. Extra check visits depend on the design and your needs. Ask the studio how many are included and what an additional visit would cost before you agree to a quote.',
      },
      {
        question: 'Who installs the interiors in Siliguri?',
        answer:
          'For our work, an installation team travels from Kolkata with the modular units. Whoever a studio uses, ask whether installers are its own team, how long they will be on site and who supervises them. The answer should be specific, not general.',
      },
      {
        question: 'Does hiring from Kolkata cost more than hiring locally?',
        answer:
          'Often there are extra lines for transport and installation travel, which a local firm may not have. A local firm may also price materials and finish differently. Compare itemised quotes with the same specification, rather than comparing one total with another.',
      },
      {
        question: 'How do I claim the warranty from another city?',
        answer:
          'Ask the studio to explain this before you sign. Our 10-year warranty covers modular components and workmanship, but it excludes labour, installation and transport charges on a claim, normal wear and tear, damage from misuse, moisture or harsh cleaners, and third-party products such as countertops, appliances and fittings. Read the written terms, including how and by when to register and claim, with your estimate.',
      },
      {
        question: 'What should I pay before the design is finished?',
        answer:
          'Consultation, measurement, estimate and 3D views need no payment. The token is small and comes only when you want detailed design. Be cautious about any studio asking for a large advance before it has measured your flat and shown you a design.',
      },
    ],
    related: [
      'modular-kitchen-in-siliguri-guide',
      'interiors-new-apartments-pradhan-nagar-sevoke-road-matigara',
      'how-to-choose-an-interior-designer-in-india',
    ],
  },
  {
    slug: 'modular-kitchen-in-siliguri-guide',
    title: 'Modular Kitchen in Siliguri: Layouts, Materials and Cost',
    description:
      'Planning a modular kitchen in Siliguri: choose a layout, pick boards that cope with monsoon humidity, and see a worked cost example from our price book.',
    category: 'modular-kitchen',
    tags: [
      'modular kitchen Siliguri',
      'kitchen design Siliguri',
      'modular kitchen cost Siliguri',
      'kitchen materials humidity',
      'BWP plywood kitchen',
    ],
    publishedAt: '2026-12-08',
    author: AUTHOR,
    priceNote:
      'The worked example uses the Kolkata baseline for a modular kitchen (₹1.4–4.5 lakh). The Siliguri travel lines are quoted separately.',
    keyTakeaways: [
      'A modular kitchen has a Kolkata baseline of ₹1.4–4.5 lakh. For Siliguri, the extra logistics lines appear separately.',
      'Choose the layout from the room first: parallel for narrow rooms, L for most, U for larger rooms, island only with real space.',
      'In a wet climate the cabinet carcass and the sink base matter most. We use moisture-resistant boards, sealed edges and ventilation behind the units.',
      'Finish grade is a large driver. At the top of each band, premium is about ₹3.42 lakh against about ₹2.33 lakh for essential (roughly 1.5 times).',
    ],
    sections: [
      {
        paragraphs: [
          'A modular kitchen for a Siliguri home has an indicative Kolkata baseline of ₹1.4–4.5 lakh, and the right layout depends on your room, not on a catalogue. In a city with long wet months, the choice that matters most is the material under the finish: a good shutter on a weak carcass can swell at the sink first.',
          'This guide takes the layout choice, the materials and the cost drivers in that order, then works one example through with figures from our price book. Our kitchens are made at our workshop in Tangra, Kolkata, and sent to Siliguri for installation. With no Siliguri showroom, the 3D design is where you will see your kitchen first.',
        ],
      },
      {
        heading: 'Start with the room, then the layout',
        paragraphs: [
          'Measure the length of each wall, the position of windows and doors, and where the water and drain points are. The sink position is hard to move, so it often decides the layout. Then match the room to a shape; our kitchen layouts guide compares straight, parallel, L, U and island plans in detail.',
          'In short, straight and parallel plans suit narrow rooms, an L-shape often suits kitchens of roughly 8 to 12 ft, and a U-shape or island needs a larger room. Three Siliguri points matter more than the shape. Tall units arrive by road in factory-made pieces, so check the lift or stairs before you choose tall pantry units. The sink base is where humidity shows first, so settle its position early. And since there is no showroom to visit, the 3D design is the only preview you get, so study it before you sign off.',
        ],
      },
      {
        heading: 'Planning around how you cook',
        paragraphs: [
          'A family that cooks a full meal twice a day needs different storage from a couple that makes breakfast. Households that cook a full meal twice a day or keep bulk stores need different storage from a couple who make breakfast, so deep drawers and a tall pantry unit are worth a look. Tell the designer how you cook, and check that the 3D views show where each vessel and jar will live.',
          'Put the chimney on the shortest practical duct run to an outside wall, and ask who is responsible for making the opening in the wall. That is civil work, and it should appear on the quote.',
        ],
      },
      {
        heading: 'Materials for a wet climate',
        paragraphs: [
          'Siliguri’s monsoon and humid air test every board and hinge. Water is rarely a puddle; it is vapour that creeps into any unsealed edge. The parts that fail first are the sink base, the bottom edge of doors and anything next to a wall that sweats.',
        ],
        bullets: [
          'Carcass: BWP (boiling water proof) plywood, which resists moisture and holds screws well. We avoid plain MDF and particle board in kitchen cabinets because they swell with moisture.',
          'Shutters: HDHMR or plywood with laminate, acrylic or PU finish. Laminate is practical and the most economical; acrylic and PU cost more and look smoother.',
          'Edges: sealed edge banding, especially at the sink base, and a lip so water cannot track under the board.',
          'Back panels and the wall behind units: allow airflow where possible, and keep the cabinet slightly off a damp wall.',
          'Hardware: branded soft-close hinges and channels, such as Hettich or Ebco, are part of premium grade; in a damp kitchen also check corrosion resistance.',
          'Countertop: choose stone or a similar non-porous surface, and fit a proper drip edge near the sink.',
        ],
      },
      {
        paragraphs: [
          'None of this is a Siliguri-only secret. It is ordinary careful kitchen-making, with a bit more attention to sealing and ventilation than a dry city would need.',
        ],
      },
      {
        heading: 'What drives the cost',
        numbered: [
          'Finish grade: essential (laminate, standard hardware), premium (acrylic or PU, soft-close, better accessories) or luxury (veneer, stone, bespoke joinery).',
          'Size and layout: more run, more corners and more tall units mean more material and more fitting time.',
          'Accessories: corner pull-outs, tall pantry units, cutlery trays and bottle pull-outs add up.',
          'Appliances and chimney: these carry their own manufacturers’ prices and are not part of the cabinets.',
          'Civil and plumbing work: moving the sink, new tiles or a new duct are separate lines.',
          'Siliguri logistics: transport and installation travel are shown on their own so you can see them.',
        ],
      },
      {
        heading: 'A worked example from the price book',
        paragraphs: [
          'The Kolkata baseline for a modular kitchen is ₹1.4–4.5 lakh, a band ₹3.1 lakh wide (₹4.5 lakh minus ₹1.4 lakh). Essential grade takes the bottom 30% of that: ₹1.4 lakh to about ₹2.33 lakh (1.4 plus 0.3 × 3.1). Premium takes the next 35%, up to about ₹3.42 lakh (1.4 plus 0.65 × 3.1). Luxury takes the rest, up to ₹4.5 lakh.',
          'Say a family in a Siliguri flat chooses a premium L-shaped kitchen. The baseline is about ₹2.33–3.42 lakh. Add electrical rework for new points, 8%: ₹2.33 lakh × 1.08 is about ₹2.52 lakh and ₹3.42 lakh × 1.08 is about ₹3.69 lakh. If the sink is also moved, civil changes add about 12% of the base: using the same base, the total becomes ₹2.33 lakh × 1.20 (about ₹2.80 lakh) to ₹3.42 lakh × 1.20 (about ₹4.10 lakh).',
        ],
        table: {
          headers: ['Premium L-shaped kitchen', 'Low', 'High'],
          rows: [
            ['Kolkata baseline, premium grade', '₹2.33 lakh', '₹3.42 lakh'],
            ['With electrical rework (+8%)', '₹2.52 lakh', '₹3.69 lakh'],
            ['With electrical and civil (+20%)', '₹2.80 lakh', '₹4.10 lakh'],
            [
              'Siliguri logistics lines',
              'Quoted separately',
              'Quoted separately',
            ],
          ],
        },
        callout:
          'Appliances, chimney and countertop stone are not in these figures. These numbers are indicative. Your itemised estimate after measurement is the price.',
      },
      {
        heading: 'Before you sign',
        paragraphs: [
          'Ask for the 3D design with the sink, hob and fridge positions marked, and have your cook look at it. Confirm the carcass board and edge treatment in writing. Check what happens to old tiles, plumbing and the electrical points, who does that work and when. If you live in an apartment, ask your housing association about delivery timings and lift use before the date is fixed.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a modular kitchen cost in Siliguri?',
        answer:
          'The indicative Kolkata baseline is ₹1.4–4.5 lakh, depending on size, layout and finish grade. For Siliguri, the logistics lines are added separately. Appliances, chimney and countertop stone usually sit outside the cabinet price. Measurement gives the real figure.',
      },
      {
        question: 'Which material is best for a kitchen in a humid climate?',
        answer:
          'For the carcass, BWP plywood is a dependable choice because it resists moisture and holds screws. HDHMR works for shutters and wet-area cabinets. We avoid plain MDF and particle board in kitchens because they swell when damp. Sealed edges matter as much as the board itself.',
      },
      {
        question:
          'Can you build a modular kitchen in Siliguri without a local showroom?',
        answer:
          'Yes. The kitchen is designed in 3D from our site measurement, made in our Tangra workshop and trucked to your home, where our installation team fits it. We have no showroom in Siliguri, so you see the design on screen and can ask for details of the boards and hardware.',
      },
      {
        question: 'How long does a modular kitchen take?',
        answer:
          'Delivery is within 45 days of design sign-off. Before that come consultation, measurement, estimate and 3D design. On site, installation depends on the size of the kitchen and on whether civil, plumbing and electrical work is finished first. Your designer should give a schedule.',
      },
      {
        question: 'Which layout should I choose for a small kitchen?',
        answer:
          'A straight or parallel layout suits narrow or small rooms, and an L-shape often suits kitchens of roughly 8 to 12 ft. Pick by how you walk between the sink, hob and fridge, not by what looks best in a photograph. A designer who has measured your room can recommend one.',
      },
      {
        question: 'Does the warranty cover the kitchen?',
        answer:
          'Our 10-year warranty covers modular components and workmanship. It does not cover third-party items such as appliances, chimney or countertop stone, which carry manufacturer warranties, nor damage from misuse or harsh cleaners. Ask for the written terms with your estimate.',
      },
    ],
    related: [
      'interiors-new-apartments-pradhan-nagar-sevoke-road-matigara',
      'monsoon-proof-interiors-siliguri-damp-ventilation-boards',
      'modular-kitchen-layouts-guide',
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
      'monsoon-proof-interiors-siliguri-damp-ventilation-boards',
      'renovating-older-siliguri-house-bungalow-scope-budget',
      'new-flat-handover-to-move-in-checklist',
    ],
  },
];
