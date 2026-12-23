import type { NeighbourhoodData } from '../types';

/** South Kolkata, extended batch 2: the residential belt from Naktala to Gariahat's inner lanes. */
export const X_SOUTH_2_NEIGHBOURHOODS: NeighbourhoodData[] = [
  {
    slug: 'naktala',
    name: 'Naktala',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Naktala is a closely built pocket of south Kolkata with its own Metro station on the north-south line. Many lanes began as colony plots settled after 1947, and small shops and newer apartment blocks now stand beside them.',
    housingStock:
      'Much of the area grew out of colony-style plots settled in the decades after 1947, so plots are often small and many houses have been extended upwards over time. Alongside them are low-rise apartment buildings put up on divided plots. Ownership is usually family-held, and a single plot may now hold flats for several relatives. Wiring and plumbing in older houses often reflect several rounds of additions.',
    homes: [
      {
        type: 'Colony-era family house floor',
        size: '600–1,100 sq ft (2–3 BHK)',
        note: 'Typical request: one floor rewired and refitted, with better storage squeezed into compact rooms.',
      },
      {
        type: 'Small low-rise apartment',
        size: '650–1,000 sq ft (2 BHK)',
        note: 'Space-saving kitchens, ceiling-height wardrobes and a workable corner for study or work.',
      },
      {
        type: 'Newer apartment on a divided plot',
        size: '900–1,300 sq ft (2–3 BHK)',
        note: 'Most jobs are a full turnkey fit-out of a bare flat before moving in.',
      },
    ],
    briefs: [
      'Rewire and re-pipe one floor of an extended family house, then fit a modular kitchen where an old cooking alcove stood.',
      'Fit ceiling-height wardrobes and a fold-down study desk into a compact 2 BHK bedroom.',
      'Replace tired bathroom fittings and redo waterproofing before the family moves back into a house they have lived in for decades.',
      'Plan separate, simple units for a joint family sharing one building across two or three floors.',
    ],
    access:
      'Lanes off the main road can be tight, and many small buildings have no lift, so panels may need to be carried up stairs. We check stair width and turning space at the site measurement. Parking for a delivery vehicle may need to be arranged with neighbours or the local club in advance. Where a building has an association, confirm its noise and working-hour rules.',
    style:
      'Practical, bright and storage-led suits these homes. Light laminates, pale walls and slim handles make small rooms feel larger, while one warm accent wall or a wooden panel keeps them from looking plain.',
    landmarks: ['Naktala Metro station'],
    nearby: [
      'netaji-nagar',
      'regent-park',
      'jadavpur',
      'garia',
      'ganguly-bagan',
    ],
    faqs: [
      {
        question:
          'Is it practical to renovate a floor in an extended Naktala house?',
        answer:
          'Often yes. Wall condition, damp and existing wiring are assessed at the first measurement, and the work is then planned floor by floor. Anything touching structure or an added storey is for you and a structural engineer to decide before interiors begin.',
      },
      {
        question:
          'Can modular furniture be installed where the building has no lift?',
        answer:
          'Yes. We build panels at our Tangra workshop and assemble them on site, so pieces travel up stairs in manageable parts. Tell us the stair width and landing turns at the first visit, and we will plan unit sizes around them.',
      },
      {
        question: 'How long does a refit take for a small 2 BHK here?',
        answer:
          'After design sign-off, delivery is planned within 45 days. The work on site depends on how much old plumbing and wiring is being replaced, which we assess at measurement. An itemised estimate lists each item, so you can see what is driving the schedule.',
      },
    ],
    geo: { lat: 22.481, lng: 88.364 },
  },
  {
    slug: 'netaji-nagar',
    name: 'Netaji Nagar',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Netaji Nagar is a residential colony in south Kolkata named after Subhas Chandra Bose. It grew as a settlement for refugee families after 1947 and is now a compact, busy neighbourhood of houses and small apartments.',
    housingStock:
      'Colony plots are generally modest rather than large estates. The first generation of houses was usually built simply, and many have since gained extra floors or been replaced with small apartment buildings of three to five storeys. Families often keep the ground floor and rent or give the upper floors to the next generation. Because buildings were altered gradually, no two floors are quite alike inside.',
    homes: [
      {
        type: 'Rebuilt small apartment block flat',
        size: '700–1,050 sq ft (2 BHK)',
        note: 'The usual job is a complete interior plan, with a sensible kitchen and one proper master wardrobe.',
      },
      {
        type: 'Older colony house, ground floor',
        size: '500–900 sq ft (1–2 BHK)',
        note: 'Damp treatment, a new kitchen and floor tiles tend to come before any decorative work.',
      },
      {
        type: 'Upper-floor family flat',
        size: '800–1,200 sq ft (2–3 BHK)',
        note: 'Often the starting point is a modern fit-out inside an old building shell.',
      },
    ],
    briefs: [
      'Treat damp at the base of ground-floor walls before laying new flooring and fitting kitchen cabinets.',
      'Convert a spare room in an upper-floor flat into a work-from-home study with shelving and a fold-away bed.',
      'Fit a pooja unit and shoe cabinet near the entrance of a flat where the door opens straight into the living room.',
      'Replace old balcony railings and grilles with a tidier design while adding a washing and storage corner.',
    ],
    access:
      'Streets inside the colony are narrow and often lined with parked scooters and cars, so delivery timing matters. Many older buildings are small, with no lift. Neighbours live very close to each other, so drilling and cutting hours are best agreed in advance. We confirm vehicle access and stair width at site measurement.',
    style:
      'Keep it clean and durable. Mid-tone wood finishes, easily wiped surfaces and one or two colour accents work well in homes with several generations under one roof and children running in and out.',
    landmarks: ['Netaji Nagar Day College'],
    nearby: ['naktala', 'regent-park', 'tollygunge', 'jadavpur'],
    faqs: [
      {
        question:
          'We live on a ground floor with damp walls. What happens first?',
        answer:
          'The source of the damp is dealt with first, whether a leaking pipe or poor drainage, before any interiors begin. Cabinets fitted against a wet wall do not last, so moisture-resistant materials and a gap from the wall are part of the plan.',
      },
      {
        question: 'Can you work in a house where family members still live?',
        answer:
          'Yes, usually. We can phase work room by room so that kitchen and one bathroom stay usable. This takes careful planning and may extend the schedule, so we agree the sequence with you when the itemised estimate is shared.',
      },
      {
        question: 'Is a flat under 800 sq ft worth a full interior plan?',
        answer:
          'Yes. Small flats gain more from careful planning than large ones. The 3D visualisation shows how storage fits before anything is built in the workshop, and the itemised estimate lists each unit.',
      },
    ],
    geo: { lat: 22.489, lng: 88.354 },
  },
  {
    slug: 'regent-park',
    name: 'Regent Park',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Regent Park lies in the Tollygunge belt of south Kolkata, a settled residential area where older houses, low-rise apartment buildings and some newer blocks share narrow internal roads.',
    housingStock:
      'Housing here is a patchwork. Some plots still carry older independent houses, while others have been redeveloped into low-rise buildings of a handful of flats each. Residents are often long-term, and many flats are lived in by the same family that bought them first. A flat in a newer building can therefore sit directly beside a house with a courtyard or garden strip.',
    homes: [
      {
        type: 'Independent house with a small garden',
        size: '1,200–2,400 sq ft (3–4 BHK)',
        note: 'Priorities are kitchen and bath upgrades, with the garden-facing rooms kept bright and open.',
      },
      {
        type: 'Low-rise apartment',
        size: '800–1,300 sq ft (2–3 BHK)',
        note: 'A complete refit with a better kitchen and built-in wardrobes is the common scope.',
      },
      {
        type: 'Older cooperative flat',
        size: '700–1,100 sq ft (2 BHK)',
        note: 'Many jobs touch only the kitchen, bathrooms and bedroom storage, leaving the main layout in place.',
      },
    ],
    briefs: [
      'Brighten a garden-facing living room in an older house with a light palette and low-profile storage that does not block windows.',
      'Rebuild an outdated kitchen in an older flat with a proper chimney and exhaust route to an outside wall, and drawers in place of deep cupboards.',
      'Add a guest-and-study room by partitioning one oversized bedroom, with a wall bed to free floor space.',
      'Install modular wardrobes with loft storage in both bedrooms of a compact flat.',
    ],
    access:
      'Internal roads here are not wide and many buildings have shared stairwells. Lifts, where they exist, tend to be small, so long panels may need to go up in sections. Check with your building or society about work timing and parking before delivery dates are set; we confirm lift and stair sizes at the site visit.',
    style:
      'Understated, comfortable interiors suit a quiet residential pocket like this. Warm timber tones, soft whites and a few well-placed indoor plants near windows fit homes with garden light and older proportions.',
    landmarks: [],
    nearby: ['tollygunge', 'netaji-nagar', 'naktala', 'haridevpur'],
    faqs: [
      {
        question: 'How do you keep garden views and open terraces intact?',
        answer:
          'Storage and furniture are planned so windows and garden views stay open, and we can design planter niches, a utility corner or a terrace storage cabinet. Material delivery routes across the garden are agreed beforehand so nothing is damaged.',
      },
      {
        question: 'Who has to approve work in a building with an association?',
        answer:
          'Usually the association or society sets rules for hours, debris removal and any change to common areas. We ask you to confirm these before work begins, and we plan the schedule around them. We do not alter structural walls without a qualified engineer.',
      },
      {
        question: 'Is a full turnkey interior possible for an older flat?',
        answer:
          'Yes. The first step is a free consultation. Plumbing and wiring are noted at measurement and an itemised estimate follows. The design is shown in 3D before sign-off, and delivery is planned within 45 days of that sign-off.',
      },
    ],
    geo: { lat: 22.491, lng: 88.345 },
  },
  {
    slug: 'jodhpur-park',
    name: 'Jodhpur Park',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Jodhpur Park is a residential area of straight lanes near Jadavpur and Dhakuria. The Jodhpur Park Boys School stands here, and older houses are gradually giving way to apartment buildings.',
    housingStock:
      'The layout is regular, with straight lanes and even plots. Many original two-storey houses remain, often with gardens or small front yards. Others have been replaced with apartment buildings of four to seven floors, so flat sizes range from modest to generous, and many owners have lived here for years.',
    homes: [
      {
        type: 'Older independent house',
        size: '1,400–2,600 sq ft (3–4 BHK)',
        note: 'Phased renovation that keeps sound old woodwork while kitchens and bathrooms are modernised.',
      },
      {
        type: 'Apartment in a rebuilt block',
        size: '1,000–1,600 sq ft (3 BHK)',
        note: 'Wants include a full interior with a proper dining space and a study for school-going children.',
      },
      {
        type: 'Older low-rise flat',
        size: '800–1,200 sq ft (2–3 BHK)',
        note: 'A modern kitchen and refreshed storage, without moving any walls.',
      },
    ],
    briefs: [
      'Update a kitchen and utility area in a mid-century house, keeping sound original timber window frames and door panels where possible.',
      'Create a study zone with shelving and a reading chair for school-age children in a 3 BHK.',
      'Build a dining-and-crockery wall that separates a large living room from the entry without closing it in.',
      'Fit wardrobes along one long bedroom wall in an older flat where cupboards used to be freestanding.',
    ],
    access:
      'Lanes are regular but not wide, and cars are often parked on both sides, so delivery vehicles may need a short window. Buildings of recent years usually have a lift; older ones may not. Schools nearby can add morning and afternoon traffic, so we usually schedule deliveries for mid-day. Confirm society timing rules before work starts.',
    style:
      'A classic look works here: wood-toned storage, simple panelling and neutral walls with a little colour in cushions or art. It fits both an older house and a newer apartment.',
    landmarks: ['Jodhpur Park Boys School'],
    nearby: [
      'jadavpur',
      'dhakuria',
      'lake-gardens',
      'prince-anwar-shah-road',
      'regent-park',
    ],
    faqs: [
      {
        question:
          'Can old timber doors and windows be kept during a renovation?',
        answer:
          'In most cases yes. We can plan around solid timber frames, repairing and polishing them, and match new cabinet finishes to them. If wood shows rot or insect damage, we will tell you at the site measurement so you can decide whether to repair or replace.',
      },
      {
        question: 'How is delivery handled when lanes are lined with cars?',
        answer:
          'We confirm the building address, lane width and gate details beforehand, and book a delivery window that avoids school-run hours. If a vehicle cannot stop outside, panels are carried in smaller loads. Please let us know about gate locks or building rules in advance.',
      },
      {
        question:
          'We want to renovate one floor of the family house. Is that fine?',
        answer:
          'Yes. Many families do one floor at a time. We plan the electrical and plumbing routes so that later floors can follow the same style, and the 3D visualisation helps you see how rooms will match across levels before the first floor is built.',
      },
    ],
    geo: { lat: 22.498, lng: 88.368 },
  },
  {
    slug: 'gol-park',
    name: 'Gol Park',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Gol Park takes its name from the roundabout on Gariahat Road, close to the Ramakrishna Mission Institute of Culture. Quiet lanes of apartment blocks and older houses fan out from the busy crossing.',
    housingStock:
      'Many buildings here date from the later twentieth century, and cooperative-style apartment blocks of three to six floors stand beside some surviving independent houses. The crossing is busy and commercial, but the lanes behind it are residential and relatively calm. Older flats often have generous rooms and balconies, while newer buildings offer smaller, more efficient layouts.',
    homes: [
      {
        type: 'Older apartment block flat',
        size: '900–1,400 sq ft (2–3 BHK)',
        note: 'Full kitchen and bath renewal, with new storage added to a layout the family already likes.',
      },
      {
        type: 'Newer compact apartment',
        size: '700–1,100 sq ft (2 BHK)',
        note: 'Efficient, space-saving storage and a flexible spare room lead the list.',
      },
      {
        type: 'Independent house floor in the lanes',
        size: '1,200–2,000 sq ft (3 BHK)',
        note: 'The aim is to modernise while keeping the familiar room sequence.',
      },
    ],
    briefs: [
      'Replace aged kitchen units and counters in a flat where the room layout works and only the fit-out needs renewing.',
      'Add built-in storage along a long balcony-facing wall so the living room keeps its light.',
      'Create a quiet work corner for someone who works from home, away from the street noise near the crossing.',
      'Convert a spare room into a guest bedroom with wardrobes and a hidden sofa bed.',
    ],
    access:
      'The Gol Park crossing is congested at peak hours, so deliveries are best timed for off-peak periods. Inside the lanes, space for vehicles is limited and many buildings have a single lift or none. Society permission for noisy work is common, so ask your building about timings early.',
    style:
      'Calm, uncluttered rooms suit flats near the crossing. Muted colours, wooden shelving, good task lighting and a few framed prints work well, and doors and glazing that cut road noise are worth considering.',
    landmarks: [
      'Gol Park roundabout',
      'Ramakrishna Mission Institute of Culture',
    ],
    nearby: [
      'gariahat',
      'ballygunge',
      'dhakuria',
      'lake-market',
      'hindustan-park',
    ],
    faqs: [
      {
        question:
          'Road noise near the crossing bothers us. What can interiors do?',
        answer:
          'Place wardrobes or bookshelves along street-facing walls, fit well-sealed windows and hang heavy curtains. At site measurement we note which rooms face the road and plan quieter uses, such as a study, at the back. These steps lessen noise; they will not remove it.',
      },
      {
        question: "Can you time deliveries around the crossing's peak hours?",
        answer:
          'Yes. We agree on a delivery slot with you beforehand, usually outside morning and evening rush, and confirm lift or stair details. If the building has a booking system for lifts or goods entry, please share it so the team arrives at the right time.',
      },
      {
        question: 'Is it worth redoing only the kitchen and bathrooms?',
        answer:
          'Often yes, particularly where the layout suits you. Kitchens and bathrooms are where old flats show wear first. We can quote them as a separate scope on the itemised estimate, and add bedroom storage or living areas later in a second phase.',
      },
    ],
    geo: { lat: 22.518, lng: 88.364 },
  },
  {
    slug: 'lake-market',
    name: 'Lake Market',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Lake Market is a neighbourhood and daily bazaar in south Kolkata, near Rashbehari Avenue and Rabindra Sarobar. Vegetable stalls, small shops and tightly packed residential buildings share the same streets.',
    housingStock:
      'This is a lived-in, mixed-use pocket. Two- to four-storey older buildings sit among newer apartment blocks, and many have shops or offices at street level. Flats above commercial frontage tend to be older and more modest, while buildings on quieter lanes are mostly family homes. Many owners are long-term residents who know their neighbours well.',
    homes: [
      {
        type: 'Flat above a shopfront',
        size: '600–1,000 sq ft (1–2 BHK)',
        note: 'Efficient kitchens, good ventilation and storage that survives frequent use matter most.',
      },
      {
        type: 'Older family building flat',
        size: '800–1,300 sq ft (2–3 BHK)',
        note: 'Refits usually keep the layout but renew floors, wiring and bathrooms.',
      },
      {
        type: 'Newer apartment on a side lane',
        size: '900–1,400 sq ft (2–3 BHK)',
        note: 'A full turnkey fit-out with a simple, modern kitchen is the typical brief.',
      },
    ],
    briefs: [
      'Improve ventilation and storage in a first-floor flat above a shop by replacing old cabinets and adding concealed shelving.',
      'Give a ground-floor flat a washable, moisture-resistant finish, since street splash and humidity reach low walls and floors.',
      'Fit a compact kitchen with a chimney and plenty of drawer storage for a household that cooks several times a day.',
      'Reorganise a narrow living room with a slim TV unit and a foldable dining table.',
    ],
    access:
      'Bazaar hours bring crowds and handcarts, so deliveries are best before the market is at its busiest or in the afternoon lull. Lanes are tight, vehicles may need to stop at a distance, and carrying panels a short way is common. We note access and carrying distance at the site visit and plan labour accordingly.',
    style:
      'Hard-wearing, wipeable and light-coloured is the sensible choice here. Laminates and sealed surfaces cope well with kitchen smoke, street dust and humidity, and pale tones keep small, shaded rooms from feeling closed in.',
    landmarks: ['Lake Market bazaar', 'Rabindra Sarobar (nearby)'],
    nearby: [
      'southern-avenue',
      'rashbehari',
      'kalighat',
      'gol-park',
      'lake-gardens',
    ],
    faqs: [
      {
        question: 'How does work go in a flat above a busy shopfront?',
        answer:
          'Deliveries are planned away from the busiest bazaar hours, and we check how materials will reach the stairs. Shop owners below may need advance notice about noise and dust, so we suggest informing them before work starts.',
      },
      {
        question:
          'Is flooding or water entry a concern for ground-floor flats here?',
        answer:
          'In low-lying lanes, water can enter during heavy monsoon rain. We cannot judge drainage from outside, so we ask residents about past events and recommend raised plinths, moisture-resistant boards and waterproof fittings for lower areas where needed.',
      },
      {
        question: 'Is a one-bedroom flat near the bazaar worth a full plan?',
        answer:
          'Yes, small flats are fully in scope. Because space is tight, the 3D visualisation is especially useful for checking storage and movement before the work is built, and the itemised estimate lists every unit.',
      },
    ],
    geo: { lat: 22.514, lng: 88.35 },
  },
  {
    slug: 'ekdalia',
    name: 'Ekdalia',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Ekdalia is a residential locality in the Ballygunge area, best known for the Ekdalia Evergreen Club and its Durga Puja. Its lanes hold older houses, small apartment buildings and a few newer blocks.',
    housingStock:
      'Ekdalia grew as part of the older residential fabric around Ballygunge. You find early and mid-twentieth-century houses, many divided between relatives, along with apartment buildings of various ages. Some lanes are very narrow and shared by several buildings. Houses tend to have their own stories of additions, so owners are often renovating around rooms that have been rearranged more than once.',
    homes: [
      {
        type: 'Divided family house',
        size: '700–1,300 sq ft (2–3 BHK)',
        note: 'A flat or floor is treated as its own home, with its own kitchen and storage.',
      },
      {
        type: 'Older apartment',
        size: '800–1,200 sq ft (2–3 BHK)',
        note: 'Kitchen, bath and flooring renewal, with modest changes to partitions.',
      },
      {
        type: 'Newer small building flat',
        size: '900–1,500 sq ft (2–3 BHK)',
        note: 'Most work is a complete fit-out with a modern look inside a lane of older buildings.',
      },
    ],
    briefs: [
      'Give a shared house floor its own kitchenette and wardrobe wall so a married child can live independently.',
      'Rework an awkward, extended layout so the passage from entry to bedrooms is clear and well lit.',
      'Build a pooja cabinet and festival-storage unit for Puja-season decorations and extra bedding.',
      'Refit a tired old bathroom with fresh waterproofing, a wall-hung toilet and a compact vanity.',
    ],
    access:
      'Lanes are narrow and Puja season changes traffic and lane use significantly, so we avoid scheduling deliveries in the weeks around the festival. Parking is limited. Houses with shared entries benefit from agreement among co-owners about access and timings before work begins.',
    style:
      'A quietly traditional palette works here: warm woods, cream or off-white walls, and brass or cane accents. Clean, modern joinery keeps it current without clashing with old windows and high ceilings.',
    landmarks: ['Ekdalia Evergreen Club'],
    nearby: [
      'ballygunge',
      'gariahat',
      'ballygunge-phari',
      'hindustan-park',
      'gol-park',
    ],
    faqs: [
      {
        question:
          'Our house is shared among relatives. How do you handle that?',
        answer:
          'We ask that all co-owners agree on the scope and on shared items like stairs, meters and water lines before work. The estimate can then be split into clear scopes for each floor, and we keep records of what each household has chosen.',
      },
      {
        question: 'Should renovation avoid the Puja season?',
        answer:
          'It is wise to plan around it. Lane use, noise sensitivity and family gatherings all peak around the festival. We usually suggest finishing major work before then, or starting afterwards, though timing is your decision and we can plan either way.',
      },
      {
        question: 'Can modular fittings suit an older house with uneven walls?',
        answer:
          'Yes. Old walls are rarely true, so we measure on site and adjust fittings with scribing panels and fillers. Our workshop in Tangra cuts to those measurements, which helps units sit neatly against uneven walls and floors.',
      },
    ],
    geo: { lat: 22.516, lng: 88.368 },
  },
  {
    slug: 'prince-anwar-shah-road',
    name: 'Prince Anwar Shah Road',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Prince Anwar Shah Road is a long arterial road in south Kolkata, used as an address for flats and houses on and just off it. The area around it runs from busy frontage to calmer residential lanes.',
    housingStock:
      'Because this is a road rather than a single neighbourhood, buildings vary a great deal. Directly on the road there are often larger apartment blocks and some commercial frontage. Just behind it, the lanes carry older houses and low-rise flats. Building age and noise change from stretch to stretch, so ask which stretch a flat is on.',
    homes: [
      {
        type: 'Road-facing apartment',
        size: '1,000–1,600 sq ft (3 BHK)',
        note: 'Turnkey interiors with sound-conscious windows and a well-separated bedroom wing are common.',
      },
      {
        type: 'Side-lane older flat',
        size: '800–1,200 sq ft (2–3 BHK)',
        note: 'Kitchen and bathroom renewal plus extra storage is the usual scope.',
      },
      {
        type: 'Independent house floor behind the road',
        size: '1,200–2,000 sq ft (3 BHK)',
        note: 'Phased modernisation of a floor the family already lives in.',
      },
    ],
    briefs: [
      'Move bedrooms away from the road side of a flat or buffer them with wardrobes and heavy curtains.',
      'Rebuild a kitchen and utility area in a side-lane flat where plumbing lines are exposed and aged.',
      'Create a work-from-home room with acoustic-friendly shelving and a door that closes properly.',
      'Plan a full turnkey fit-out for a newly handed-over road-facing flat, from false ceiling to wardrobes.',
    ],
    access:
      'On the main road, delivery vehicles often cannot wait at the kerb for long, so unloading is planned in short slots. Side lanes can be tight. Newer blocks usually have lifts and a goods entry, while older ones may not. Check with your society about where materials can be staged.',
    style:
      'Road-facing flats suit crisp, contemporary interiors with good lighting and sound-aware furnishing, while side-lane homes do well with a softer, more traditional palette. Pick one direction per home and keep storage simple.',
    landmarks: [],
    nearby: [
      'jadavpur',
      'lake-gardens',
      'jodhpur-park',
      'tollygunge',
      'dhakuria',
    ],
    faqs: [
      {
        question: 'How do I know which stretch of the road my flat is on?',
        answer:
          'Share the building name or the nearest landmark and we will confirm the stretch during the consultation. It matters because road-facing flats and side-lane flats differ in noise, delivery access and building age, all of which affect the plan.',
      },
      {
        question:
          'Does being on the main road change how you plan the interiors?',
        answer:
          'Yes. We note which rooms face the road at site measurement and put bedrooms and study areas on the quieter side where the layout allows. Wardrobes along street-facing walls, sealed windows and heavy curtains reduce noise but cannot remove it. Window replacement is a decision for you and your society.',
      },
      {
        question: 'Do you take up turnkey work in new apartments here?',
        answer:
          'Yes. A bare flat gets a full plan: consultation, site measurement, itemised estimate and 3D visualisation, then delivery within 45 days of design sign-off. Branded materials and a 10-year warranty on modular components and workmanship apply.',
      },
    ],
  },
  {
    slug: 'purba-putiary',
    name: 'Purba Putiary',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Purba Putiary sits in the south-western part of Kolkata, between the Tollygunge and Behala sides of the city. It is a quiet residential pocket of modest independent houses and low-rise apartment buildings.',
    housingStock:
      'Compared with the denser city core, this belt generally has lower buildings and more space between them. Expect modest independent houses beside newer apartment blocks of a few floors. Some lanes can sit lower than the main roads, which matters for ground floors. Many owners are families who bought a plot to build their own home, often finishing the house floor by floor.',
    homes: [
      {
        type: 'Self-built family house',
        size: '1,000–2,000 sq ft (2–4 BHK)',
        note: 'Full interiors for a house built shell-only, often finished floor by floor.',
      },
      {
        type: 'Low-rise apartment',
        size: '750–1,200 sq ft (2–3 BHK)',
        note: 'Efficient turnkey interiors with plenty of wardrobe space.',
      },
      {
        type: 'Ground-floor flat or house room',
        size: '600–1,000 sq ft (1–2 BHK)',
        note: 'Moisture-conscious finishes and raised, washable flooring come first.',
      },
    ],
    briefs: [
      'Fit out a newly built shell house floor by floor, starting with kitchen, bathrooms and the main bedroom.',
      'Use water-resistant boards with sealed cut edges for ground-floor cabinets in a lower-lying lane.',
      'Add a wide balcony or terrace storage unit for a family that dries clothes and keeps plants outdoors.',
      'Plan a flexible spare room that serves as study by day and guest room when relatives visit.',
    ],
    access:
      'Roads vary from reasonably open to narrow internal lanes, and some stretches can be slow after heavy rain. Small apartment buildings may have a lift, but panels for houses are often carried through a front gate and stair. Route, gate width and standing water are noted at the site visit.',
    style:
      'Simple, durable and bright works best: light floors, matte laminates and sensible hardware. With more daylight than in dense lanes, you can use richer wood tones or a darker accent wall without losing brightness.',
    landmarks: [],
    nearby: ['behala', 'tollygunge', 'haridevpur'],
    faqs: [
      {
        question: 'Does low-lying ground affect my interiors?',
        answer:
          'It can for ground floors. Water may enter in heavy monsoon rain on some lanes, so we recommend raised plinths, moisture-resistant boards and fittings above likely water levels. Ask neighbours about past events; we cannot tell this from the map.',
      },
      {
        question:
          'We built a shell house and want interiors floor by floor. Is that possible?',
        answer:
          'Yes. We plan the whole house once, then deliver in stages so style and electrical points stay consistent. The estimate is itemised per stage, and the 3D visualisation shows how floors will match when complete.',
      },
      {
        question:
          'Is modular furniture practical for a house with a front gate and stairs?',
        answer:
          'Yes. Panels from our Tangra workshop are carried in through the gate and assembled indoors. Gate and stair widths are measured on site so units are cut to pass through, and the 10-year warranty on modular components applies.',
      },
    ],
  },
  {
    slug: 'hindustan-park',
    name: 'Hindustan Park',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Hindustan Park is a small residential grid beside Gariahat, a short walk from the market and Gariahat Road. Its quiet lanes mix older houses, cooperative flats and newer low-rise buildings.',
    housingStock:
      'Being so close to Gariahat, many plots have been rebuilt as small apartment buildings of four or five floors. A few older independent houses remain and are often shared by families across generations. The compact grid means buildings stand close together, and rooms frequently look onto neighbours rather than open sky, so daylight is a design concern.',
    homes: [
      {
        type: 'Cooperative or older apartment',
        size: '800–1,300 sq ft (2–3 BHK)',
        note: 'Kitchen and bath renewal, plus lighter, brighter finishes in shaded rooms.',
      },
      {
        type: 'Newer low-rise flat',
        size: '900–1,500 sq ft (2–3 BHK)',
        note: 'Usually a complete interior with practical storage in each room.',
      },
      {
        type: 'Shared family house floor',
        size: '900–1,600 sq ft (2–3 BHK)',
        note: 'Separate, self-contained units for each household.',
      },
    ],
    briefs: [
      'Use reflective, light finishes and mirrors to lift a shaded living room that faces a neighbouring wall.',
      'Fit a kitchen with a proper chimney and cross-ventilation in a flat where windows are limited.',
      'Provide a wardrobe-and-dressing wall in the main bedroom without shrinking the bed area.',
      'Plan lighting in layers, with warm lamps for evenings and good task lights over the kitchen counter.',
    ],
    access:
      'The grid is compact, and the nearby Gariahat market draws crowds and vehicles, particularly on weekends and in the evening. We schedule deliveries for weekday mid-mornings where possible. Buildings of four floors or fewer often have no lift, so stair width and landings are noted at site measurement.',
    style:
      'Daylight is limited between close buildings, so pale walls, light cabinet fronts with a soft sheen and indirect lighting help. Natural wood details and cane keep rooms from feeling clinical.',
    landmarks: ['Gariahat Market (nearby)'],
    nearby: [
      'gariahat',
      'dover-lane',
      'gol-park',
      'ekdalia',
      'ballygunge-phari',
    ],
    faqs: [
      {
        question: 'Our flat gets little daylight. What can interiors do?',
        answer:
          'Layout, colour and lighting help a great deal. Pale walls, light fronts with a soft sheen, mirrors placed opposite windows and layered lighting all brighten dim rooms. The 3D visualisation lets you compare options before anything is made.',
      },
      {
        question:
          'How do you manage deliveries near the Gariahat market crowds?',
        answer:
          'We choose off-peak times, often weekday mornings, and confirm entry and parking with your building. Panels may be carried a short distance on foot if a vehicle cannot stop at the gate. Please tell us about any local restrictions.',
      },
      {
        question:
          'Can a small apartment still get a full set of modular storage?',
        answer:
          'Yes. Compact flats often benefit most from planned storage, such as ceiling-height wardrobes, under-bed drawers and kitchen corner units. We design these after the site measurement so every measurement is exact, and the estimate lists each unit.',
      },
    ],
    geo: { lat: 22.519, lng: 88.366 },
  },
  {
    slug: 'dover-lane',
    name: 'Dover Lane',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Dover Lane is a residential lane near Gariahat, widely known through the Dover Lane Music Conference, a classical music festival first held in the early 1950s. Houses and apartments line the lane and the streets around it.',
    housingStock:
      'The lane has a mix of older houses with generous rooms, cooperative-style flats and a few rebuilt apartment blocks. Plots are not large, so buildings stand close together. Many households have lived here for years, so renovations often work around cherished furniture, books and instruments.',
    homes: [
      {
        type: 'Older house with large rooms',
        size: '1,200–2,200 sq ft (3–4 BHK)',
        note: 'Sensitive upgrades that keep high ceilings and old floors where they are sound.',
      },
      {
        type: 'Cooperative flat',
        size: '850–1,300 sq ft (2–3 BHK)',
        note: 'Refreshed kitchens and storage that can hold books and keepsakes.',
      },
      {
        type: 'Rebuilt apartment',
        size: '1,000–1,600 sq ft (3 BHK)',
        note: 'A complete turnkey plan, with a good living room for gatherings.',
      },
    ],
    briefs: [
      'Build a floor-to-ceiling bookshelf and display wall for books, records and framed photographs in a large living room.',
      'Dedicate a music corner for a harmonium, tanpura or keyboard, with storage and a little sound softening nearby.',
      'Refit an old kitchen while keeping the dining table and cane chairs that the family already loves.',
      'Fit discreet wardrobes in an older bedroom with high ceilings, using loft space above.',
    ],
    access:
      'The lane is quiet but narrow, and cars are often parked along it, so delivery vehicles may stop at the lane entrance. Older houses may have wide staircases that make carrying easier, while cooperatives vary. We confirm stopping points and stair details at the site visit.',
    style:
      'A refined, lived-in look works: wood storage with simple lines, textured fabrics, and lighting that makes reading and music comfortable. Let the house keep its character and add storage that blends in.',
    landmarks: [],
    nearby: [
      'hindustan-park',
      'gariahat',
      'gol-park',
      'dhakuria',
      'ballygunge-phari',
    ],
    faqs: [
      {
        question: 'Can you build storage for books, records or instruments?',
        answer:
          'Yes. We design open shelves, closed cabinets with soft-close doors and padded niches according to what you own. Bring measurements of larger items, such as a tanpura or speaker, and we will size the units around them in the 3D plan.',
      },
      {
        question: 'We want to keep our old furniture. Is that workable?',
        answer:
          'Often, yes. We plan new fittings to sit with pieces you keep, matching tones and heights, and we mark them on the layout. At the free consultation, point out what must stay so it is built into the design from the start.',
      },
      {
        question: 'How is noisy work handled in a narrow, quiet lane?',
        answer:
          'The lane is narrow, so we plan loading carefully and keep noisy work within hours your neighbours agree to. If your building has a society, check its rules first. We confirm vehicle stopping points at the site visit and arrange delivery accordingly.',
      },
    ],
    geo: { lat: 22.52, lng: 88.36 },
  },
  {
    slug: 'ballygunge-phari',
    name: 'Ballygunge Phari',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      "Ballygunge Phari is a locality on the Ballygunge side of Gariahat. The name is generally understood to come from 'phari', a word for a police outpost.",
    housingStock:
      'Housing here is a blend of older apartment buildings, small cooperatives and houses on subdivided plots, set along busy through-roads and quieter lanes behind. Buildings range from the later twentieth century to a few recent rebuilds. Flats near the through-road are exposed to traffic and shops, while interior lanes feel residential. This makes noise and daylight the first things to assess in a visit.',
    homes: [
      {
        type: 'Older apartment near the main road',
        size: '800–1,300 sq ft (2–3 BHK)',
        note: 'Refits focus on noise, ventilation and storage.',
      },
      {
        type: 'Interior-lane apartment',
        size: '900–1,500 sq ft (2–3 BHK)',
        note: 'Complete interiors for a quieter, family-oriented setting.',
      },
      {
        type: 'House floor on a subdivided plot',
        size: '900–1,600 sq ft (2–3 BHK)',
        note: 'Upgrades that leave the rooms the family knows well unaltered.',
      },
    ],
    briefs: [
      'Re-plan a main-road flat so bedrooms sit at the quieter back and the living room takes the front.',
      'Replace worn laminate and plywood cabinets in a long-lived-in kitchen with moisture-resistant modular units.',
      'Add a utility and washing corner near the kitchen in a flat where laundry currently spills into a balcony.',
      'Fit a wall-mounted TV unit and display shelves that suit a narrow living room.',
    ],
    access:
      'Through-roads here are busy and stopping is difficult, so delivery vehicles are scheduled in short windows and sometimes unload around the corner. Inside the lanes, space is tighter. Whether a lift exists depends on the building. We confirm stopping points and carrying distance at the site visit.',
    style:
      'Practical contemporary interiors suit a mixed locality like this. Neutral walls, wood-look laminates and simple, concealed storage cope well with traffic dust and still look fresh, while soft furnishings add warmth.',
    landmarks: ['Ballygunge Station (nearby)'],
    nearby: [
      'ballygunge',
      'gariahat',
      'ekdalia',
      'dover-lane',
      'hindustan-park',
    ],
    faqs: [
      {
        question:
          'Why is the area called Phari, and what should I put in my address?',
        answer:
          'Phari is generally understood to mean a police outpost. For practical purposes, use the building name and the nearest cross-street when sharing your address with us, so our team and delivery vehicles find the right lane.',
      },
      {
        question:
          'Which rooms should I treat first in a flat facing the through-road?',
        answer:
          'Start with the bedrooms and any study. We note which rooms face the road at site measurement and suggest swapping uses where the layout allows, so sleeping and working rooms sit at the back. Storage walls, sealed windows and heavy curtains help, though they reduce noise rather than remove it.',
      },
      {
        question: 'What happens to a bathroom with persistent damp?',
        answer:
          'We look at the walls and ceilings around the bathroom to find where the moisture comes from, and recommend repairs first. Waterproofing is redone before tiling and appears as its own line in the itemised estimate.',
      },
    ],
    geo: { lat: 22.526, lng: 88.368 },
  },
];
