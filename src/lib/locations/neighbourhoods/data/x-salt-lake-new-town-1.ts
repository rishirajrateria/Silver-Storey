import type { NeighbourhoodData } from '../types';

/** Salt Lake and New Town, first batch: the numbered Salt Lake sectors, New Town action areas and the Rajarhat-side suburbs. */
export const X_SALT_LAKE_NEW_TOWN_1_NEIGHBOURHOODS: NeighbourhoodData[] = [
  {
    slug: 'salt-lake-sector-i',
    name: 'Salt Lake Sector I',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    qualifier: 'North-West',
    differsFrom: {
      slug: 'salt-lake-sector-ii',
      text: 'Sector I lies in the north-western corner of Bidhannagar, in lettered blocks of leased plots, while Sector II holds the Karunamoyee bus stand and mixes homes with busy road frontage.',
    },
    summary:
      'Sector I lies in the north-western corner of Bidhannagar, laid out in lettered blocks on land reclaimed from salt marsh. Its tree-lined avenues, parks and mix of private plots and shopping make it a settled, walkable address.',
    housingStock:
      'Plots here were leased out under a planned scheme, so the typical home began as a modest independent house of a few floors. Many have since been rebuilt as small apartment buildings with a flat per floor, while some original houses remain with the same family. Rooms are often generous, but older construction may have dated wiring and bathrooms. Redevelopment keeps going, so new and old sit side by side on one street.',
    homes: [
      {
        type: 'Original independent house floor',
        size: '1,200–2,000 sq ft (3–4 BHK)',
        note: 'A refit one floor at a time is common here, usually kitchens, bathrooms and bedroom storage first.',
      },
      {
        type: 'Rebuilt small-building flat',
        size: '900–1,500 sq ft (2–3 BHK)',
        note: 'A full turnkey interior soon after possession is the usual wish in these flats.',
      },
      {
        type: 'Block-edge apartment above shops',
        size: '700–1,100 sq ft (2 BHK)',
        note: 'Owners often want compact storage and sound-softening finishes where road and market activity sit close by.',
      },
    ],
    briefs: [
      'Replace a thirty-year-old kitchen in an original block house with moisture-resistant modular units and a proper chimney route.',
      'Turn a spare ground-floor room into a home office with a separate entrance for a doctor or consultant working from home.',
      'Rewire and re-tile bathrooms in an older house floor before any wardrobes or panelling go in.',
      'Add built-in storage along a long passage in a rebuilt flat so the living room stays uncluttered.',
    ],
    access:
      'Block roads are wide compared with most of Kolkata, and tempo access is usually straightforward, though some lanes fill with parked cars in the evening. Rebuilt apartment buildings normally have a lift; the old houses often do not. Permission rules differ by building, so check noise hours with your association. Local authority rules on plot use also apply if you plan any alteration beyond interiors.',
    style:
      'Homes here suit an unfussy, bright treatment: light timber, pale walls and good natural ventilation. Larger old rooms handle a mix of tall storage and a few traditional pieces well, while newer flats are better served by clean, handleless modular lines.',
    landmarks: ['City Centre Salt Lake'],
    nearby: [
      'salt-lake-sector-ii',
      'salt-lake',
      'baguiati',
      'lake-town',
      'kestopur',
    ],
    faqs: [
      {
        question:
          'Can I renovate the interiors of an old Sector I house without new permission?',
        answer:
          'Interior work such as kitchens, wardrobes and flooring usually does not need plan sanction, but any change to walls, floors or the facade does. Check with the local municipal office and your building association before starting. We handle the interior side after the site measurement and leave structural questions to your engineer.',
      },
      {
        question:
          'Is waterproofing a concern in older Salt Lake houses built on reclaimed land?',
        answer:
          'Damp can show up in older ground-floor rooms and bathrooms, so we look at wall bases, plumbing and the terrace at the site measurement. Where seepage is visible, we recommend fixing it before cabinets or paint go on, because wood and laminate suffer if moisture remains behind them.',
      },
      {
        question:
          'Can you plan deliveries around Sector I roads and block rules?',
        answer:
          'Yes. Panels and fittings come from our Tangra workshop in small vehicles, and we agree a delivery window with your association. Please tell us about gate timings and any rule against heavy vehicles inside the block. Deliveries and fitting then follow the 45 days from design sign-off.',
      },
    ],
    geo: { lat: 22.585, lng: 88.405 },
    pin: ['700064'],
  },
  {
    slug: 'salt-lake-sector-ii',
    name: 'Salt Lake Sector II',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    qualifier: 'Karunamoyee',
    differsFrom: {
      slug: 'salt-lake-sector-iii',
      text: 'Sector II holds the Karunamoyee bus stand and has busier road frontage, while Sector III lies in the central belt of Bidhannagar, close to the Salt Lake Stadium.',
    },
    summary:
      'Sector II is the part of Bidhannagar that holds the Karunamoyee bus stand. It mixes residential blocks with busy road frontage, offices, clinics and a long run of small businesses.',
    housingStock:
      'Residential blocks hold a combination of older independent houses and low apartment buildings, with more commercial use along the main roads than in the quieter sectors. Several owners run a clinic, coaching class or small office from a ground floor and live above. Buildings of different decades share the same block, so the condition of wiring, plumbing and lifts varies a great deal from one gate to the next.',
    homes: [
      {
        type: 'House with office or clinic below',
        size: '1,400–2,200 sq ft (3–4 BHK upstairs)',
        note: 'Owners want the family floors kept quiet and private, with a distinct entrance and waiting-area fit-out below.',
      },
      {
        type: 'Older block apartment',
        size: '850–1,300 sq ft (2–3 BHK)',
        note: 'Typical requests are a new kitchen, upgraded bathrooms and wardrobes in every bedroom.',
      },
      {
        type: 'Newer low-rise flat',
        size: '1,000–1,600 sq ft (2–3 BHK)',
        note: 'Buyers usually want complete interiors in one go, often with a small prayer unit and a study nook.',
      },
    ],
    briefs: [
      'Separate a work area from the family floor in a house where the ground floor serves as a clinic.',
      'Use acoustic-friendly panelling and thicker curtains in bedrooms facing a busy road.',
      'Replace damp-affected cupboards in an older flat with moisture-resistant boards and sealed edges.',
      'Fit a compact kitchen with full-height storage into a 2 BHK where the original layout cannot move.',
    ],
    access:
      'Main roads carry heavy traffic through the day, so we aim to schedule deliveries in the quieter morning hours. Inner block lanes are wide enough for small vehicles, but parking is often tight near commercial frontage. Many apartment buildings have lifts, though sizes differ. Associations commonly ask for advance intimation before drilling, so we share the work schedule early.',
    style:
      'The sector asks for practical, durable interiors: washable surfaces, closed storage and layouts that keep street noise out. A neutral palette with warm wood accents works equally well for working households and for retired owners of older houses.',
    landmarks: ['Karunamoyee bus stand'],
    nearby: [
      'salt-lake-sector-i',
      'salt-lake-sector-iii',
      'salt-lake',
      'salt-lake-sector-v',
    ],
    faqs: [
      {
        question:
          'Can you design a home that also has a clinic or office on the ground floor?',
        answer:
          'Yes, we plan the two spaces separately, with their own entrance, lighting, electrical load and storage. Check that your local rules and building papers allow professional use of that floor. We prepare the interior drawings, estimate and 3D views after a free consultation and site measurement.',
      },
      {
        question: 'How noisy is the work, and will my neighbours object?',
        answer:
          'Most of our fabrication happens in the Tangra workshop, so on-site work is mainly fitting and finishing. We keep drilling to agreed hours and share a schedule with your association. Buildings here stand close together, so telling neighbours in advance usually avoids friction.',
      },
      {
        question:
          'Do older Sector II flats need rewiring before new interiors?',
        answer:
          'Often it is worth checking. At the site visit we look at the switchboard, earthing and visible conduit. If the wiring is old, we suggest replacing the concealed runs before fitting modular units, since opening finished panels later is expensive and untidy.',
      },
    ],
    geo: { lat: 22.581, lng: 88.412 },
    pin: ['700091'],
  },
  {
    slug: 'salt-lake-sector-iii',
    name: 'Salt Lake Sector III',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    qualifier: 'Stadium',
    differsFrom: {
      slug: 'salt-lake-sector-iv',
      text: 'Sector III lies in the central belt of Bidhannagar near the Salt Lake Stadium, while Sector IV lies towards the Sector V side.',
    },
    summary:
      'Sector III lies in the central belt of Bidhannagar, close to the Salt Lake Stadium. Residential blocks here sit alongside offices, sporting activity and wide arterial roads that link to Sector V and the Bypass.',
    housingStock:
      'Housing is a blend of original leased-plot houses and apartment buildings that took their place over the decades. Because the area is central and well connected, many flats are rented to working tenants, so interiors are often refreshed for new occupants rather than redesigned from scratch. Several owners want a mid-way renovation: new kitchen, repainted walls and added storage while the rest of the flat stays intact.',
    homes: [
      {
        type: 'Rented-out apartment being refreshed',
        size: '800–1,200 sq ft (2 BHK)',
        note: 'Durable, easy-to-clean modular kitchens and wardrobes suit a tenant or a returning family.',
      },
      {
        type: 'Owner-occupied block house floor',
        size: '1,400–2,200 sq ft (3–4 BHK)',
        note: 'Residents of long standing request storage, a better bathroom layout and a bright family living room.',
      },
      {
        type: 'Newer rebuilt apartment',
        size: '1,100–1,700 sq ft (2–3 BHK)',
        note: 'These buyers prefer full turnkey interiors with dining and puja zones planned together.',
      },
    ],
    briefs: [
      'Refresh a rental flat with a hard-wearing modular kitchen and fitted wardrobes that keep the place easy to maintain.',
      'Redo a tired bathroom, including waterproofing and drainage, in a flat that has not been touched for decades.',
      'Create a work-from-home corner for a household member who visits a Sector V office only occasionally, without losing living-room space.',
      'Add a compact dining-cum-storage unit that opens the living area in a long, narrow apartment.',
    ],
    access:
      'Wide arterial roads make it simpler for a delivery vehicle to reach the block, but entry into inner lanes depends on local parking. Older buildings may have small lifts or only stairs, which affects how we move long panels. Expect most associations to ask for a work permit and fixed hours for drilling; we list every restriction before work is scheduled.',
    style:
      'Practical modern interiors fit well: light walls, neutral laminates and modular storage that is easy to wipe down. Where owners live in long-held houses, a few warmer wood tones and traditional elements keep the rooms feeling like home.',
    landmarks: ['Salt Lake Stadium'],
    nearby: [
      'salt-lake-sector-ii',
      'salt-lake-sector-iv',
      'salt-lake',
      'salt-lake-sector-v',
    ],
    faqs: [
      {
        question:
          'I rent out my Sector III flat. Can you plan interiors for a tenant?',
        answer:
          'Yes. For rented flats we suggest tough, easy-clean finishes and storage that does not depend on personal taste. We prepare an itemised estimate so you can see exactly what you are paying for, and our modular components carry a 10-year warranty on components and workmanship.',
      },
      {
        question: 'Will a partial renovation look uneven next to old rooms?',
        answer:
          'It can if it is not planned. We match floor levels, door heights and paint tones across the flat and show the full effect in a 3D visualisation first. Many Sector III owners start with the kitchen and bathrooms and add bedrooms later, and we plan for that.',
      },
      {
        question:
          'How long does a kitchen refit take in an occupied Sector III home?',
        answer:
          'Workshop production runs separately, so on-site disruption is limited to demolition, fitting and finishing. Exact timing depends on how much old work has to be removed. Our delivery commitment of 45 days applies after design sign-off, and we discuss kitchen downtime at the site visit.',
      },
    ],
  },
  {
    slug: 'new-town-action-area-i',
    name: 'New Town Action Area I',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    qualifier: 'Early',
    differsFrom: {
      slug: 'new-town-action-area-ii',
      text: 'Action Area I is among the earlier-developed blocks of New Town, while Action Area II is the part that contains Eco Park.',
    },
    summary:
      'Action Area I is among the earlier-developed blocks of New Town, the planned township east of the city that grew around Rajarhat. Its grid roads, housing complexes and commercial strips reflect planned urban development rather than gradual growth.',
    housingStock:
      'Most homes are flats in gated apartment complexes, handed over bare or with only basic finishing. Buildings are comparatively young, so owners are rarely dealing with decades-old plumbing or wiring. Some complexes are towers with shared clubhouses and security, while smaller low-rise buildings and plotted houses also exist. Because many flats were bought as investments or first homes, a large share of interior work starts from an empty shell.',
    homes: [
      {
        type: 'Gated-complex 2 BHK',
        size: '750–1,100 sq ft (2 BHK)',
        note: 'Complete interiors that keep the kitchen, wardrobes and TV unit practical for a small family are the usual request.',
      },
      {
        type: 'Gated-complex 3 BHK',
        size: '1,100–1,700 sq ft (3 BHK)',
        note: 'A fully planned home with a separate dining area, a puja corner and fitted storage in all bedrooms is the common wish.',
      },
      {
        type: 'Plotted or low-rise house floor',
        size: '1,200–2,200 sq ft (3–4 BHK)',
        note: 'Families request custom storage and a flexible room that can serve as a study or guest bedroom.',
      },
    ],
    briefs: [
      'Plan a full turnkey interior for a bare 3 BHK, from false ceiling and lighting to modular kitchen and wardrobes.',
      'Fit a compact home office into a 2 BHK for a couple who work from home on hybrid schedules.',
      'Add a balcony storage and seating arrangement that fits within the complex rules on facades.',
      'Use light colours and mirrors to make a modest living room feel larger.',
    ],
    access:
      'Complexes usually have security gates, visitor registers and fixed windows for material entry, so we ask for the society office timetable early. Lifts normally handle panels well, though service-lift booking may be required. Wide township roads make delivery vehicles easy to manage, but internal driveways differ by complex. Your society may limit work to certain hours, usually on weekdays.',
    style:
      'New Town flats favour a contemporary look: clean lines, bright finishes and clever use of compact floor plans. Soft wood tones with a few darker accents add warmth to what can otherwise feel like a standard builder layout.',
    landmarks: ['Biswa Bangla Sarani'],
    nearby: [
      'salt-lake',
      'new-town',
      'em-bypass',
      'salt-lake-sector-iv',
      'new-town-action-area-ii',
    ],
    faqs: [
      {
        question:
          'Does my New Town society need to approve interior work before you start?',
        answer:
          'Most complexes ask owners to submit an interior work application, share contractor details and pay a deposit. Rules differ by society, so please check yours. We provide worker lists and a work schedule on request and plan fitting windows around permitted hours.',
      },
      {
        question: 'What should I check when taking possession of a bare flat?',
        answer:
          'Look at floor levels, seepage near the bathroom, window fittings and electrical point positions before starting interiors. We note these at the site measurement and tell you which items to raise with the builder. Settling builder defects first avoids damaging new woodwork later.',
      },
      {
        question: 'Can you finish my Action Area I flat within a fixed time?',
        answer:
          'Our commitment is delivery within 45 days after design sign-off, with modular parts made at our Tangra workshop. The sign-off date depends on how quickly measurements, estimate and 3D views are agreed. Society approval and material-entry slots can add days, so we plan them in advance.',
      },
    ],
  },
  {
    slug: 'new-town-action-area-ii',
    name: 'New Town Action Area II',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    qualifier: 'Eco Park',
    differsFrom: {
      slug: 'new-town-action-area-iii',
      text: 'Action Area II contains Eco Park and its nearby complexes, offices and public buildings, while Action Area III is set further out, with apartment projects of different ages and some plots that may still be vacant.',
    },
    summary:
      'Action Area II is the part of New Town that contains Eco Park, a large urban park with water bodies and walking paths. Residential complexes, offices and public institutions share the area with this open green space.',
    housingStock:
      'Housing here is mostly new apartment complexes, from mid-rise blocks to taller towers, with some designed around landscaped courtyards. Many owners take possession of a bare flat or one with light builder fit-out, though building age varies, so the first job is to check what has already been fitted.',
    homes: [
      {
        type: 'Park-facing apartment',
        size: '1,000–1,600 sq ft (2–3 BHK)',
        note: 'Owners want interiors that make use of large windows and balcony views, with furniture that does not block light.',
      },
      {
        type: 'Compact first-home flat',
        size: '650–950 sq ft (1–2 BHK)',
        note: 'Young families ask for space-saving beds, wardrobes and kitchens that make a small plan feel complete.',
      },
      {
        type: 'Large tower apartment',
        size: '1,500–2,300 sq ft (3–4 BHK)',
        note: 'These households request fully planned living areas, dressing zones and home-office space.',
      },
    ],
    briefs: [
      'Frame a park-view living room with a low TV unit and sheer curtains so the outlook stays the focus.',
      'Design a small flat with a fold-away study desk, loft storage and a kitchen that opens to the dining area.',
      'Plan balcony seating and planter ledges that follow the society rules on external appearance.',
      'Build a master-bedroom wardrobe wall with a dressing counter in a tower flat with a wide frontage.',
    ],
    access:
      'Large complexes control entry carefully: expect a material gate pass, a service-lift schedule and restricted working hours. Roads in the township are wide, which helps delivery vehicles, but each complex has its own internal rules. Higher floors can mean more time moving panels, so we plan sequencing with the society before the first delivery.',
    style:
      'With open views nearby, light, airy interiors work best: pale floors, glass, slim furniture and green accents inside. Warm wood and soft lighting prevent a modern flat from feeling too plain or clinical.',
    landmarks: ['Eco Park'],
    nearby: [
      'new-town-action-area-i',
      'new-town-action-area-iii',
      'new-town',
      'rajarhat',
      'chinar-park',
    ],
    faqs: [
      {
        question:
          'My flat overlooks Eco Park. How should the design use the view?',
        answer:
          'We keep windows and balconies as clear as possible, place larger furniture away from glazing and choose curtains that let in light. A 3D visualisation shows how the room reads in daylight before anything is made. Orientation and glare vary by building, so we check on site.',
      },
      {
        question: 'Are tower flats harder to fit out than low-rise ones?',
        answer:
          'Only in logistics. Panels travel by service lift, and booking slots matter more on higher floors. We confirm lift dimensions and society timings at the site measurement so long boards, countertops and appliances fit. The interior work itself is the same as in any apartment.',
      },
      {
        question:
          'Do you handle a bare flat from the builder through to move-in?',
        answer:
          'Yes. We offer a single turnkey process: free consultation, site measurement, itemised estimate and 3D visualisation, then execution in our Tangra workshop and on site. Delivery is within 45 days of design sign-off, and modular components and workmanship carry a 10-year warranty.',
      },
    ],
    geo: { lat: 22.598, lng: 88.462 },
  },
  {
    slug: 'new-town-action-area-iii',
    name: 'New Town Action Area III',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    qualifier: 'Outer',
    differsFrom: {
      slug: 'new-town-action-area-i',
      text: 'Action Area III is set further from the first developed areas and may have vacant plots, while Action Area I is among the earlier-developed blocks of New Town.',
    },
    summary:
      'Action Area III is another planned block of New Town, set further from the first developed areas, with apartment projects of different ages and some plots that may still be vacant.',
    housingStock:
      'Housing is mainly apartment projects, and flats usually come bare or with minimal fitting. Completion status varies by project, so check lifts, power and common areas with your builder before interior work is scheduled. Owners include families moving in and investors who plan to let the flat, so budgets and finish choices can differ widely between neighbouring buildings.',
    homes: [
      {
        type: 'Recently handed-over 2 BHK',
        size: '700–1,050 sq ft (2 BHK)',
        note: 'A complete, budget-aware interior finished soon after possession is the usual aim.',
      },
      {
        type: 'Mid-size family 3 BHK',
        size: '1,100–1,600 sq ft (3 BHK)',
        note: 'Families look for a full package with wardrobes in each bedroom, a modular kitchen and a prayer unit.',
      },
      {
        type: 'Larger corner or top-floor flat',
        size: '1,500–2,200 sq ft (3–4 BHK)',
        note: 'More space allows zoned living, a dressing area and a spare room that works as an office.',
      },
    ],
    briefs: [
      'Finish a first home in a new complex with a modular kitchen, wardrobes and a simple false ceiling in one phased plan.',
      'Plan a flat so the second bedroom can later move from study to child bedroom without new carpentry.',
      'Make a top-floor flat comfortable in summer with lighter finishes and thoughtful lighting.',
      'Add generous utility storage in the kitchen and passage so bulk groceries and household supplies have a home.',
    ],
    access:
      'Roads are wide, but internal paths, lifts and parking differ by project and may not be complete everywhere. Ask your builder or society which lift is open for material and what hours are allowed, because a building still being finished can delay deliveries even when our workshop is ready.',
    style:
      'A clean, uncluttered contemporary look suits these new flats, with plenty of storage and finishes that hold up to everyday use. Because families here are often settling in, flexible layouts that can change over a few years are a sensible choice.',
    landmarks: [],
    nearby: [
      'new-town-action-area-ii',
      'new-town',
      'rajarhat',
      'new-town-action-area-i',
    ],
    faqs: [
      {
        question: 'My building is not fully complete. Can I start interiors?',
        answer:
          'Often yes, once the flat has been handed over, but common areas, lifts and power can still be unfinished. We check these at the site measurement and tell you if starting now will cause delays. It is usually worth waiting for reliable lift access and a working electricity supply.',
      },
      {
        question: 'Should I do everything at once or in phases in a new flat?',
        answer:
          'Both work. Kitchen, bathrooms and bedroom wardrobes are the usual first phase, while decorative panelling and extra furniture can follow. We prepare an itemised estimate so you can see each part separately and decide what to do now and what later.',
      },
      {
        question: 'Is the area far for your team to reach from Tangra?',
        answer:
          'New Town is across the city from our workshop, so we plan trips in batches and avoid peak traffic where we can. This does not change our 45-day delivery commitment after design sign-off. We confirm vehicle access and timing with the society before the first delivery.',
      },
    ],
    geo: { lat: 22.575, lng: 88.485 },
  },
  {
    slug: 'narayanpur',
    name: 'Narayanpur',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    summary:
      'Narayanpur lies in the Rajarhat belt north-east of Salt Lake, where older village settlements meet newer construction. Its streets mix self-built houses, small shops and apartment buildings put up as the area has been developed.',
    housingStock:
      'The area grew from former agricultural settlement, so many homes are family-built houses of two or three floors, often on irregular plots. Newer small apartment buildings have appeared on inherited land, usually low to mid-rise, and a few larger complexes sit nearby. Construction quality and age differ from lane to lane, which makes a careful site check more important here than the building name.',
    homes: [
      {
        type: 'Family-built independent house',
        size: '1,200–2,400 sq ft (3–5 bedrooms)',
        note: 'Modernising one or two floors at a time, with new kitchens and bathrooms first, is typical for these houses.',
      },
      {
        type: 'Small apartment building flat',
        size: '700–1,200 sq ft (2–3 BHK)',
        note: 'Rooms are limited, so a compact turnkey interior with strong storage works best.',
      },
      {
        type: 'Newer complex flat',
        size: '900–1,500 sq ft (2–3 BHK)',
        note: 'Recent flats suit a full fit-out with a clear separation of living and sleeping zones.',
      },
    ],
    briefs: [
      'Update an older family house floor with a new kitchen, repaired bathrooms and wardrobe walls while the rest stays occupied.',
      'Plan a compact kitchen and dining unit that fits an apartment sized for a small family.',
      'Seal and finish ground-floor walls against seasonal damp before fitted woodwork goes in.',
      'Build a shoe cabinet and entry storage into a flat with a small landing.',
    ],
    access:
      'Some lanes are narrow and shared with two-wheelers, so a smaller vehicle may be needed for panels. Smaller buildings often have a lift, but not always, so we count floors before planning. Heavy rain can make unpaved or low stretches difficult, which is another reason to schedule outside peak monsoon days.',
    style:
      'Practical, family-friendly interiors suit this area: sturdy laminates, plenty of closed storage and light colours that brighten modest rooms. A touch of warm wood keeps modular units from feeling too plain.',
    landmarks: [],
    nearby: ['gopalpur', 'chinar-park', 'rajarhat', 'mahisbathan', 'baguiati'],
    faqs: [
      {
        question:
          'Can you renovate a house built by the family over several years?',
        answer:
          'Yes. Houses extended in stages often have mixed wall thickness, uneven floors and varied wiring. We measure carefully, flag what needs repair first and plan the interiors around it. Structural questions stay with your own engineer, and we work within the existing building.',
      },
      {
        question:
          'Is waterlogging a concern when I plan ground-floor interiors?',
        answer:
          'In low-lying parts of the wider Rajarhat belt, water can stand in the monsoon. For ground-floor rooms we suggest moisture-resistant boards, raised cabinet bases and a check of drainage and wall dampness before fitting. We note the risks at the site measurement.',
      },
      {
        question: 'Do you work on small apartment buildings with only stairs?',
        answer:
          'Yes, though it affects planning. Panels must be carried up, so we cut parts to sizes that can turn on a staircase and allow extra time for fitting. We count floors and measure stair width at the site visit before confirming a delivery plan.',
      },
    ],
    geo: { lat: 22.612, lng: 88.446 },
  },
  {
    slug: 'gopalpur',
    name: 'Gopalpur',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    summary:
      'Gopalpur belongs to the Rajarhat Gopalpur area on the north-eastern side of Kolkata, a mix of long-standing settlements and newer apartment buildings that have developed along its main roads.',
    housingStock:
      'Gopalpur mixes inherited family houses with newer apartment buildings that have replaced or sit beside them. Some plots hold a joint family across several floors, which shapes how kitchens and storage are shared. New apartments tend to be low or mid-rise and often serve first-time buyers moving from older parts of the city. Rooms in older homes can be small, so efficient storage matters more than extra furniture.',
    homes: [
      {
        type: 'Multi-generation family house',
        size: '1,400–2,600 sq ft (3–5 bedrooms)',
        note: 'Large families need upgraded kitchens, shared storage and bathrooms that serve several rooms.',
      },
      {
        type: 'Mid-rise apartment',
        size: '750–1,300 sq ft (2–3 BHK)',
        note: 'A practical turnkey interior sized for a small family on a limited budget is the usual brief.',
      },
      {
        type: 'Ground-floor house with rental above',
        size: '1,000–1,800 sq ft (2–4 BHK)',
        note: "Hard-wearing finishes for the rented floor and a more personal fit-out for the owner's own floors.",
      },
    ],
    briefs: [
      'Give a joint-family house a larger shared kitchen and dining space with ample closed storage.',
      'Convert a spare room into a children study area with fitted desks and shelving.',
      'Set up an apartment for a couple moving from rented housing, in one tidy and affordable package.',
      'Improve ventilation and light in a ground-floor room using lighter finishes and fewer bulky cabinets.',
    ],
    access:
      'Access varies a lot: main roads take vehicles easily, while inner lanes can be narrow or crowded. Ask your association about work hours and material entry. Lane width, stairs and parking decide the vehicle and delivery time for each address, so we record them when we measure.',
    style:
      'Warm, uncluttered interiors with generous closed storage tend to work well here, since many homes house several family members. Light walls and simple modular lines open up smaller rooms, while a few traditional touches suit households that value continuity.',
    landmarks: [],
    nearby: [
      'narayanpur',
      'rajarhat',
      'chinar-park',
      'baguiati',
      'mahisbathan',
    ],
    faqs: [
      {
        question:
          'Can you plan one design for a house shared by several generations?',
        answer:
          'Yes. We start with who uses which room and when, then plan shared kitchens, storage and quiet spaces accordingly. A 3D visualisation helps everyone agree before work starts, and an itemised estimate lets families split the work into phases.',
      },
      {
        question:
          'What happens if my building is only reachable by a narrow lane?',
        answer:
          'We send smaller vehicles and cut panels to sizes that fit the access. The site visit records the lane width, turns and any steps. If a large item cannot reach the door, we plan assembly on site rather than risk damage.',
      },
      {
        question: 'Can I upgrade just the kitchen and bathrooms now?',
        answer:
          'Yes. Many Gopalpur owners start with these two because they take the most daily wear. We design them so they match later bedroom or living-room work, and the estimate lists each part separately so you can add rooms when your budget allows.',
      },
    ],
    geo: { lat: 22.618, lng: 88.452 },
  },
  {
    slug: 'mahisbathan',
    name: 'Mahisbathan',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    summary:
      'Mahisbathan lies just east of Sector V, on low-lying ground in the Rajarhat belt. It has grown into a residential pocket of small apartment buildings and independent houses within reach of the IT district.',
    housingStock:
      'The area has a mix of independent houses and small apartment buildings, many put up in recent decades as demand grew near the Sector V workplaces. The land is low in places, so ground-floor rooms deserve a moisture check before any woodwork goes in. Many flats are rented by people working nearby, so owners often renovate with tenants or resale in mind.',
    homes: [
      {
        type: 'Small apartment building flat',
        size: '650–1,100 sq ft (1–2 BHK)',
        note: 'Investors and owners look for neat, low-maintenance interiors that rent or resell easily.',
      },
      {
        type: 'Independent house floor',
        size: '1,200–2,000 sq ft (3–4 BHK)',
        note: 'A modern kitchen, upgraded bathrooms and added bedroom storage head the list for families.',
      },
      {
        type: 'Newer mid-rise flat',
        size: '900–1,400 sq ft (2–3 BHK)',
        note: 'Working couples tend to want a complete interior with a built-in desk for hybrid work.',
      },
    ],
    briefs: [
      'Fit a compact one-bedroom flat for an IT professional with a fold-out workspace and wardrobe along a single wall.',
      'Protect ground-floor woodwork from damp with raised bases, sealed edges and moisture-resistant boards.',
      'Refit a rented flat with a robust kitchen that tenants can keep clean easily.',
      'Add pooja and storage into a living room in a house where space is tight.',
    ],
    access:
      'Roads near the main road are busy at commuting hours, and some inner lanes are narrow. Some smaller buildings have only stairs, which affects how long panels are carried. Where a lane is low, we avoid scheduling delicate deliveries on days of heavy monsoon rain and confirm entry rules with your association.',
    style:
      'Moisture-aware, low-maintenance interiors fit the area: sealed edges, easy-clean surfaces and light colours. Compact modular storage, a built-in desk and multi-use furniture make small flats more comfortable for working households here.',
    landmarks: [],
    nearby: ['salt-lake-sector-v', 'chinar-park', 'new-town', 'gopalpur'],
    faqs: [
      {
        question: 'Is damp a bigger risk here than in other parts of Kolkata?',
        answer:
          'Ground floors in low-lying places can be more exposed to moisture, especially in monsoon. We check wall bases, drainage and past water marks at the site visit and recommend moisture-resistant boards, sealed edges and slightly raised bases where needed.',
      },
      {
        question:
          'I am buying to rent near Sector V. What interiors make sense?',
        answer:
          'Durable finishes, a functional modular kitchen, fitted wardrobes and sensible lighting usually matter more than decorative detail. We prepare an itemised estimate so you can compare options against your budget and decide how much fit-out suits a rental.',
      },
      {
        question:
          'Can you fit a work desk into a small flat without crowding it?',
        answer:
          'Yes. Fold-down desks, desks built into wardrobe walls and corner units make space for work without taking over the bedroom or living room. We confirm dimensions at the site measurement and show the layout in 3D before building.',
      },
    ],
    geo: { lat: 22.575, lng: 88.435 },
  },
  {
    slug: 'chinar-park',
    name: 'Chinar Park',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    summary:
      'Chinar Park is a busy junction on Rajarhat Main Road, on the way into New Town. It combines shops, small offices and residential buildings with road access in several directions.',
    housingStock:
      'The area is a mix of older independent houses, small apartment buildings and newer complexes within a short distance of the main road. Commercial activity runs along the road frontage, with homes behind it, so noise and dust differ greatly between a main-road flat and one tucked into an inner lane. Many owners are working families who bought for the location and now want the interior made practical.',
    homes: [
      {
        type: 'Main-road apartment',
        size: '800–1,300 sq ft (2–3 BHK)',
        note: 'Sound-softening finishes and closed storage keep a room calm despite traffic outside.',
      },
      {
        type: 'Inner-lane independent house',
        size: '1,200–2,200 sq ft (3–4 BHK)',
        note: 'Kitchen and bathroom upgrades and bedroom storage across one or two floors are the usual requests.',
      },
      {
        type: 'Newer complex flat',
        size: '900–1,500 sq ft (2–3 BHK)',
        note: 'A ready-to-live-in turnkey plan with a study nook and a puja unit suits these flats.',
      },
    ],
    briefs: [
      'Use thicker curtains, sealed windows and soft finishes in a main-road bedroom to keep street noise down.',
      'Fit a modular kitchen with a strong chimney route in a flat where cooking smells must leave quickly.',
      'Plan wardrobes and a work desk in a 2 BHK for two people working different shifts.',
      'Add a storage-rich entrance in an apartment that opens straight onto a landing.',
    ],
    access:
      'The junction is congested at peak hours, so delivery timing matters more than in quieter areas. Inner lanes can be narrow and parked-up. Newer complexes control entry through a gate and ask for material passes. We plan deliveries for off-peak times and agree them with your society or neighbours.',
    style:
      'Interiors that insulate against the outside suit this junction: layered curtains, closed storage and calm, neutral colours. For inner-lane houses and complexes, brighter palettes with warm wood keep rooms welcoming without much decoration.',
    landmarks: ['Rajarhat Main Road'],
    nearby: ['rajarhat', 'new-town-action-area-i', 'narayanpur', 'baguiati'],
    faqs: [
      {
        question: 'Can interiors reduce traffic noise in a main-road flat?',
        answer:
          'They can reduce it, though not remove it. Better window fittings, heavier curtains, upholstered headboards and closed storage along shared or road-facing walls all help. We discuss options at the site visit and tell you what is realistic for your flat.',
      },
      {
        question:
          'When is the best time to schedule deliveries near Chinar Park?',
        answer:
          'Mid-morning or early afternoon is usually easier than commuting hours, since the junction is busiest then. We agree a date and time window with your society or neighbours, and confirm vehicle size once we have seen the lane and the building entrance.',
      },
      {
        question: 'Do you work in both older houses and newer complexes here?',
        answer:
          'Yes. Older houses often need repairs and rewiring checks before interiors, while complexes arrive bare and need only a complete plan. Both start with a free consultation and site measurement, followed by an itemised estimate and a 3D visualisation.',
      },
    ],
  },
];
