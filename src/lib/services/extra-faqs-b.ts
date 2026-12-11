import type { FAQ } from '@/lib/seo/schema';

/**
 * Additional FAQs for the last ten services in SERVICES (3BHK to renovation).
 * Keyed by service slug and merged with each service's own faqs. Every rupee
 * figure is taken from the service data in ./index.ts.
 */
export const EXTRA_FAQS_B: Record<string, FAQ[]> = {
  '3bhk-interior-design': [
    {
      question:
        'What decides where a 3BHK budget lands between ₹8 and ₹18 lakh?',
      answer:
        'Carpet area (3BHK flats usually run from about 1,100 to 1,800 sq ft), finish grade from laminate up to veneer, PU or acrylic, kitchen size and loose furniture. Each of these moves the total within the range. The itemised quote breaks it down room by room, so you can see where the money goes.',
    },
    {
      question: 'Can I use different finishes in different rooms?',
      answer:
        'Yes, and it is the usual way to control cost. Many families put acrylic in the kitchen, veneer in the living room and laminate in the guest room. The itemised estimate prices every room on its own, so you can upgrade or downgrade one room and see the change straight away.',
    },
    {
      question: 'How should the three bedrooms be planned?',
      answer:
        'Each room is planned for the person using it. The master usually gets a larger wardrobe, a dresser and a headboard wall. A kids’ room needs study space and durable finishes. A guest or study room may need a fold-away bed or a desk. We decide this during the site measurement, before drawing anything.',
    },
    {
      question: 'Will the work start before I approve the 3D design?',
      answer:
        'No. The 45-day delivery clock starts after design sign-off, not before. First comes the free consultation, site measurement, itemised estimate and 3D visualisation. Factory work and site work begin only after you approve the design and the quote in writing, so changes are cheapest while it is still on screen.',
    },
    {
      question: 'What does the 10-year warranty cover in a 3BHK?',
      answer:
        'For 10 years it covers modular cabinets, shutters, drawers, panels, hardware and accessories, and the workmanship of their installation. It excludes normal wear and tear, damage from misuse, moisture or harsh cleaners, and labour, installation and transport charges on a claim. Third-party products such as countertops, appliances and fittings carry the maker’s own warranty. Register within 7 days of handover and ask for the terms in writing.',
    },
  ],

  '4bhk-interior-design': [
    {
      question: 'What drives the cost of a 4BHK or duplex above ₹14 lakh?',
      answer:
        'Scope and specification more than size. Whether the home has an island kitchen, a home theatre, a staircase with integrated lighting, automation and custom furniture, and whether finishes are natural stone, veneer or PU, all decide where the total lands within the range. The itemised estimate lists each item, so you can see what each choice does to the figure.',
    },
    {
      question: 'Why does a large home need a dedicated project manager?',
      answer:
        'More rooms mean more trades working in sequence: civil, electrical, stone, joinery, painting and automation. A dedicated project manager keeps those trades from clashing, tracks material arrival and sends weekly reports. Without one, delays in one room, such as stone or custom furniture, tend to hold up everything that follows.',
    },
    {
      question: 'Can the home be designed for one style throughout?',
      answer:
        'Yes. The principal designer develops one material and colour story for the whole home, then adapts it room by room, so the living area, bedrooms and staircase feel related. You can still keep distinct moods in specific rooms, such as a home theatre, as long as the shared materials link them together.',
    },
    {
      question: 'What should I decide before the design stage begins?',
      answer:
        'Work out who uses which room, how many people live in the home, what furniture you are keeping and which rooms need special use, such as a theatre, den or walk-in wardrobe. Also decide your automation expectations early, because wiring and conduits must be planned before ceilings and walls are closed.',
    },
    {
      question: 'How is smart-home automation added to the interiors?',
      answer:
        'It is planned along with the electrical layout. Typical choices are lighting scenes, curtain motors and AC control. Wiring, switch positions and hidden conduits are fixed during design, because adding them after panelling is expensive. We discuss which controls you will actually use, so the system stays simple to run.',
    },
  ],

  'villa-interior-design': [
    {
      question: 'How is a villa different from an apartment for interiors?',
      answer:
        'A villa has more freedom and more to coordinate. You get double-height spaces, a staircase, a terrace and outdoor links, but also several floors, longer wiring and plumbing runs, and often a landscape team working alongside. Apartments usually need storage planning inside a fixed box, while villas need a single plan that connects all levels.',
    },
    {
      question:
        'What pushes a villa project towards the top of the cost range?',
      answer:
        'Villa projects start around ₹18 lakh for a compact 3-bedroom villa and can go beyond ₹80 lakh for large bungalows with custom furniture and automation. Built-up area, number of bedrooms, natural stone, solid wood, engineered flooring and a home theatre all push the total up. The detailed estimate after the site visit separates each area.',
    },
    {
      question: 'Do you design the staircase and double-height areas?',
      answer:
        'Yes. The foyer, staircase and double-height living room are designed as part of the whole-villa concept, including railings, wall treatment and lighting. These spaces are visible from several floors, so they need careful detailing and a lighting plan that can be reached for cleaning and bulb changes.',
    },
    {
      question: 'Can the terrace, deck and balcony be included?',
      answer:
        'Yes, they are part of the scope. We plan seating, shade, storage and lighting, and choose materials that suit outdoor conditions, since indoor finishes often fail in sun and rain. For major landscape or waterproofing work, we coordinate with the relevant contractors so the outdoor and indoor plans match.',
    },
    {
      question: 'How are multiple contractors managed on a villa project?',
      answer:
        'One project manager holds the schedule and the budget. Civil, electrical, stone, carpentry and automation trades work to a single plan and a single itemised estimate, so you deal with one point of contact. Landscape work is coordinated with the project manager as a separate scope. If you live elsewhere, the weekly video walkthroughs let you review progress without visiting.',
    },
  ],

  'commercial-office-interiors': [
    {
      question:
        'What does MEP cover in an office fit-out, and why does it move cost?',
      answer:
        'MEP stands for mechanical, electrical and plumbing work. In an office that usually means power and data points, HVAC and fire-safety provisions, and any pantry plumbing. It moves cost because the quantity of points, ducting and cabling grows with the number of workstations and rooms, and it must be planned before ceilings and partitions close. The itemised estimate shows it as its own line.',
    },
    {
      question: 'How do you decide between open workstations and cabins?',
      answer:
        'It depends on how your team works. Teams that collaborate all day suit open layouts, while roles with calls or confidential work need cabins or quiet rooms. We usually plan a mix, with focus zones and meeting rooms, and check the headcount you expect now and in the next few years.',
    },
    {
      question: 'Do you handle electrical, data and AC work?',
      answer:
        'We coordinate it as part of the fit-out. Power points, data cabling and HVAC layouts are planned with the workstation layout so cables and ducts do not conflict with partitions or ceilings. Where the building has its own approved vendors or rules, we work within them. Confirm this during the site measurement.',
    },
    {
      question:
        'Can the office be fitted out while I am still using the space?',
      answer:
        'It is possible for small changes, but noise, dust and blocked access usually make it hard. For a full fit-out, working in an empty premises is faster and cleaner. If you must stay, we can phase the work by area and schedule noisy tasks outside working hours. Tell us this early.',
    },
    {
      question: 'What should I check with the building before starting?',
      answer:
        'Ask the landlord or building management about fit-out permissions, working hours, material lift access, noise limits and any security deposit. Some buildings need drawings approved before work starts. Sorting this out early prevents delays, and it is much easier to plan around these rules than to discover them mid-project.',
    },
  ],

  'retail-store-interiors': [
    {
      question: 'What makes a retail store layout work?',
      answer:
        'A clear path from the entrance, products visible from the door, and easy browsing without crowding. Hero products go where customers look first, and the billing counter sits where staff can watch the floor. We plan the layout around how customers move, and test it on the drawing before anything is built.',
    },
    {
      question: 'Why does lighting matter so much in a shop?',
      answer:
        'Lighting decides what customers notice and how products look. General lighting keeps the floor even, while track or spot lighting highlights displays. Poor lighting can make colours look wrong, especially in fashion and jewellery. We plan lighting along with the display units, so lamps are aimed at products and not at walls.',
    },
    {
      question: 'What drives retail fit-out cost between ₹1,500 and ₹5,000?',
      answer:
        'Cost per sq ft moves with the store category, the display system, the finish quality, and the façade and signage. Custom cabinets, security glass and detailed lighting cost more than standard shelving. The itemised estimate shows each of these parts separately, so you can see which one is driving the total.',
    },
    {
      question: 'Can you follow my brand guidelines or franchise design?',
      answer:
        'Yes. Share the brand manual or the franchisor’s drawings early. We follow specified colours, signage, display systems and layouts, and adapt them to your actual shop size and shape. Where the franchisor supplies fixtures, we plan the space around them and coordinate the installation.',
    },
    {
      question: 'How long will my shop stay closed for the fit-out?',
      answer:
        'It depends on the size and the amount of custom work. Display units, counters and signage are usually made in advance at our workshop, so the time on site is shorter. We agree a schedule after design approval, and you can plan your stock and opening date around it.',
    },
    {
      question: 'Should I plan storage and a back office in a small shop?',
      answer:
        'Yes. Without storage, stock ends up on the shop floor and spoils the display. Even a small shop benefits from hidden storage under counters, behind display walls or in a compact back area, along with a place for billing equipment and staff belongings. We include this in the layout from the start.',
    },
  ],

  'restaurant-cafe-interiors': [
    {
      question: 'How do you decide how many seats a restaurant can have?',
      answer:
        'We plan seating around circulation, service paths and comfort, not just the maximum count. Tables need enough space for staff to move with trays, and guests should not be bumped when others pass. Rules on fire exits and licensing also affect layout. We test several seating plans on the drawing before choosing one.',
    },
    {
      question: 'Does the cost include kitchen equipment?',
      answer:
        'No. The ₹1,800 to ₹6,000 per sq ft range covers the front-of-house area and excludes kitchen equipment. We coordinate the kitchen layout, exhaust and service flow with the design, but the equipment itself is bought separately, so budget for it in addition to the interior cost.',
    },
    {
      question: 'Which materials work for a busy café or restaurant?',
      answer:
        'Surfaces that are durable and easy to clean. Tabletops, counters and floors take spills, heat and heavy use, so we choose finishes that resist stains and wear. Terrazzo, tile and wood flooring are common options. Fabrics on seating should be wipeable or removable. Pretty but delicate finishes tend to look tired quickly.',
    },
    {
      question: 'How do you control noise in a restaurant?',
      answer:
        'With soft surfaces and sensible planning. Hard walls, floors and ceilings reflect sound, so we add upholstered seating, acoustic ceiling treatment, panels or curtains where possible. Keeping the bar and kitchen service area away from quiet tables also helps. Comfortable conversation matters, because guests stay longer in rooms that are easier to talk in.',
    },
    {
      question: 'What should I arrange before the interior work starts?',
      answer:
        'Check your licences, the landlord’s fit-out rules, and exhaust, fire and gas requirements early, since they influence the layout. Know your menu and service style, because they decide the kitchen size and counter design. We coordinate these with the design so opening is not delayed by approvals.',
    },
    {
      question: 'Can you design a small café for a limited budget?',
      answer:
        'Yes. A small café works best with a clear concept, a compact counter, fewer but well-chosen seating types and good lighting. Spending goes where guests look first, such as the counter, the entrance and the main wall. Our itemised estimate lets you see which items to trim or defer.',
    },
  ],

  'kids-room-interiors': [
    {
      question: 'How do you make a kids’ room safe?',
      answer:
        'We round the edges of furniture, use low-VOC paints and finishes, add soft-close hardware to prevent trapped fingers, and keep heavy items fixed to walls. Beds with guard rails and sensible heights for the child’s age matter too. Tell us your child’s age so we can plan for that stage.',
    },
    {
      question: 'Is a bunk bed a good idea for two children?',
      answer:
        'It saves floor space, and many shared rooms use it. The top bunk is better for older children, so for very young ones a trundle or two single beds may be safer. We check the ceiling height, fan position and guard rails before recommending a layout. Storage under or beside the bed adds more space.',
    },
    {
      question: 'How do I set up a good study area in a kids’ room?',
      answer:
        'Give the desk natural light if possible, with a proper task lamp and a comfortable, adjustable chair. Keep shelves within reach and place the desk away from the TV or play area. We plan the desk and shelves at the right height for your child now, and note how they can be adjusted later.',
    },
    {
      question: 'How can the room grow with my child?',
      answer:
        'Keep the fixed furniture neutral and put themes in layers that are easy to change: wall colour, decals, curtains and bedding. Wardrobes with adjustable shelves can move from toys to books to clothes. The study desk can stay. A fresh coat of paint then updates the room without replacing the furniture.',
    },
    {
      question: 'What finishes are easiest to clean in a child’s room?',
      answer:
        'Use washable laminate on furniture, and a washable-grade, low-VOC paint in satin or soft sheen on walls, so marks, spills and drawings wipe off. Satin also hides fingerprints better than very glossy surfaces. Avoid fragile veneers or fabric panels on low walls, where children are most likely to scuff and scribble.',
    },
    {
      question: 'What does the ₹1.8 lakh starting price cover?',
      answer:
        'It covers a bed, study desk, wardrobe and feature wall at the entry specification. Extras such as bunk beds with built-in storage, larger wardrobes, custom themed walls or higher-grade finishes raise the total. The itemised estimate shows each element, so you can add or remove things to match your budget.',
    },
  ],

  'pooja-room-design': [
    {
      question: 'Can a pooja unit fit in a small flat?',
      answer:
        'Yes. A wall-mounted mandir unit is made for this. It can sit on a wall in the living room, a passage or a bedroom corner without needing a separate room. We size it to the wall, add a shelf for the idols and a drawer for pooja items, and take care with the lighting and the wall behind it.',
    },
    {
      question:
        'What is the difference between a mandir unit and a pooja room?',
      answer:
        'A mandir unit is furniture on a wall, with a base, back panel and often doors. A pooja room is a separate enclosed space with its own door, flooring and walls. The cost FAQ above gives the price for each.',
    },
    {
      question: 'Which materials are suitable for a mandir?',
      answer:
        'Teak and carved wood, marble, Corian and brass are common choices, along with CNC-cut jaali panels. Marble is easy to clean and cool under the idols. Wood gives a warm look but needs a finish that handles oil and heat. We help match the material to your budget and the way you do your pooja.',
    },
    {
      question: 'Is it safe to burn diyas and incense in a mandir unit?',
      answer:
        'It can be, with planning. Keep the flame area on a non-combustible surface such as marble or stone, leave clear space above, and avoid placing curtains or wooden parts next to the diya. We include provisions for diyas and incense, and ventilation helps to disperse smoke. Never leave a flame unattended.',
    },
    {
      question:
        'Can the pooja room be placed under a staircase or next to a bathroom?',
      answer:
        'Vastu guidance usually advises against these positions, and many families avoid them for practical and personal reasons. Where the layout leaves little choice, we look for the best available alternative and tell you the trade-offs openly. The decision remains yours, since it depends on your family’s beliefs.',
    },
  ],

  'luxury-interior-design': [
    {
      question:
        'What is included in a luxury project that is not in a standard one?',
      answer:
        'A principal designer leads the concept, and the joinery, furniture and lighting are more custom. Natural stone, book-matched veneers and designer lighting are used, along with automation and art curation. The detailing is also more demanding, with aligned joints and consistent shadow gaps. Projects start at ₹25 lakh.',
    },
    {
      question: 'How long does a luxury interior project take?',
      answer:
        'Design sign-off comes first. Stone selection and custom pieces can need extra lead time, so we allow for sourcing and approvals before site work starts. The schedule is confirmed in writing after design approval. Rushing custom items often costs more in the end than waiting.',
    },
    {
      question: 'Do I need to pick materials myself?',
      answer:
        'You approve them, but we do the groundwork. We shortlist stone, veneers, metals and fabrics, show samples, and explain how each one ages and what upkeep it needs. Choose from real samples in your home’s light, not a catalogue photo, because stone and wood vary slice to slice.',
    },
    {
      question: 'How is natural stone maintained?',
      answer:
        'Marble and similar stones need sealing and gentle care. Wipe spills quickly, particularly acidic ones like lemon or tea, use mild stone-safe cleaners, and avoid harsh acids. Stone floors may need periodic polishing or resealing. We explain the upkeep for each stone we specify, so there are no surprises later.',
    },
    {
      question: 'Can luxury design be added to only some rooms?',
      answer:
        'Yes, though the home usually looks best if the finish level feels consistent. Many clients put the highest specification in the living room, master suite and kitchen, and simpler finishes elsewhere. We plan transitions so the difference does not feel abrupt. The itemised estimate shows the cost of each choice.',
    },
  ],

  'renovation-remodeling': [
    {
      question: 'What happens in the condition survey?',
      answer:
        'We inspect walls, floors, ceilings, plumbing, wiring and any dampness, and note what can stay and what must be replaced. In older homes, hidden problems often sit behind tiles or plaster. The survey helps us set a realistic scope and itemised estimate, and warn you of what may be found when walls are opened.',
    },
    {
      question: 'Why can a renovation cost more than expected?',
      answer:
        'Hidden problems are the usual cause, such as damaged pipes, old wiring, seepage or uneven walls found after demolition. Scope changes midway also add cost. A proper survey reduces surprises, and it helps to keep some buffer in your budget. We tell you early when something unexpected needs a decision.',
    },
    {
      question: 'Should wiring and plumbing be replaced during renovation?',
      answer:
        'If the home is old, it is often worth it. Walls and floors are open anyway, and replacing old pipes or wiring is far cheaper then than later. We assess their condition during the survey and recommend what to replace and what can stay. Rewiring is part of our renovation scope.',
    },
    {
      question: 'Can the layout be changed in an older flat?',
      answer:
        'Often, but not always. Non-structural partition walls can usually be moved, while structural walls and columns cannot be altered casually. In flats, the society’s rules and plumbing stacks may limit changes. Check with your society and, where needed, a structural engineer before we finalise any layout change.',
    },
    {
      question: 'How do you manage dust and noise in an occupied home?',
      answer:
        'We phase the work room by room, seal the work area with dust barriers, cover floors and furniture, and clear debris daily. Noisy work is planned for sensible hours and building rules. Even so, some disruption is unavoidable. For full renovations we recommend moving out for 4 to 8 weeks.',
    },
  ],
};
