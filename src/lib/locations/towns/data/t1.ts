import type { TownData } from '../../types';

/** Content for batch t1; see plan.ts for the slugs this file owns. */
export const TOWNS_1: TownData[] = [
  {
    slug: 'barasat',
    name: 'Barasat',
    district: 'North 24 Parganas',
    climate: 'tropical-wet',
    housing: ['mixed', 'independent', 'builder-floor'],
    nearby: ['madhyamgram', 'barrackpore', 'habra', 'kolkata'],
    geo: { lat: 22.722, lng: 88.481 },
    profile: {
      summary:
        'Barasat is the administrative seat of North 24 Parganas, so courts, government offices and schools shape daily life here. It sits on the flat delta plain north-east of Kolkata, along Jessore Road and the Sealdah rail line towards Bongaon and Hasnabad.',
      housing:
        'Much of the town is made of independent family houses on small plots, many two or three storeys tall and rebuilt floor by floor as families grow. Newer apartment blocks and builder floors line some of the main roads and the streets by the station. Government employees, lawyers, teachers and Kolkata commuters make up a large share of the people who renovate here.',
      conditions:
        'The land is very flat, and older lanes can hold water after heavy monsoon rain. We check ground-floor levels and past water marks during measurement, and keep base units on raised plinths in such rooms. Ambient humidity stays high for most of the year, so plywood and laminates for kitchens and bathrooms are chosen for moisture resistance rather than looks alone.',
      logistics:
        'Jessore Road is the main way in, and a drive of roughly an hour from Kolkata stretches when it is jammed. The measurement visit is fixed beforehand and a 3D design follows. Units are cut and finished in Tangra, then fitted by a team that travels up with the truck.',
      briefs: [
        'Rebuilding the ground floor of a family house with a larger kitchen and a separate dining space for a joint household.',
        'Study and storage for a government officer family whose flat doubles as a home office for evening work.',
        'Wardrobes and a pooja unit for a first-floor flat in a small block near the station.',
        'A court-going advocate wanting a book-lined study corner with locked storage for files at home.',
      ],
      style:
        'Barasat homes tend to be practical and family-centred, so we lean towards warm wood tones, easy-to-wipe surfaces and generous closed storage. Cane or jali panels can soften plain concrete rooms without making them feel decorated for show.',
      landmarks: ['Barasat court and district administrative complex'],
      localities: [
        'Champadali',
        'Nabapally',
        'Hridaypur',
        'Kazipara',
        'Kadambagachhi',
      ],
      faqs: [
        {
          question:
            'My Barasat house gets water in the lane during monsoon. Does that change the kitchen design?',
          answer:
            'Yes. We note the usual water level during measurement and set base units on raised plinths with moisture-resistant boards. Skirting and the lowest shelf are kept clear of the floor. If the problem is structural drainage, we suggest you fix that before fitting anything expensive.',
        },
        {
          question:
            'Can you renovate only one floor of our independent house in Barasat?',
          answer:
            'Yes, that is a common request. We measure only that floor, plan services such as electrical points and plumbing with the rest of the house in mind, and keep dust and noise in check. The estimate is itemised, so you pay only for the rooms you choose.',
        },
        {
          question:
            'Do we need permission from the municipality for interior work?',
          answer:
            'Plain interior fit-out normally does not need a fresh sanction, but adding a floor, closing a balcony or changing the structure does. Rules and fees vary, so ask the municipality or your plan engineer before we start. We can work to whatever is approved.',
        },
        {
          question:
            'How do modular units reach Barasat from your Tangra workshop?',
          answer:
            'Panels and carcasses are made in Tangra, packed and sent by road, then assembled on site by our team. We agree a delivery day beforehand so someone is home and the lift or staircase is free. Work completes within 45 days of design sign-off.',
        },
      ],
    },
  },
  {
    slug: 'madhyamgram',
    name: 'Madhyamgram',
    district: 'North 24 Parganas',
    climate: 'tropical-wet',
    housing: ['high-rise', 'mixed', 'builder-floor'],
    nearby: ['barasat', 'barrackpore', 'kolkata', 'habra'],
    geo: { lat: 22.699, lng: 88.455 },
    profile: {
      summary:
        'Madhyamgram grew from a village on the Jessore Road corridor into a busy municipality north of Kolkata. Its Chowmatha crossing is the commercial heart, and the town often suits families who want a Kolkata-linked address at a lower cost.',
      housing:
        'Newer apartment buildings of several storeys now stand beside older two-storey houses, and many flats are bought by first-time buyers or families moving out of denser parts of Kolkata. Builder floors in small plots are also common. Renovation requests usually come from owners fitting out a bare or semi-finished flat, or modernising a house that has changed hands.',
      conditions:
        'The area is low-lying delta land, and parts of the town can see waterlogging when heavy rain meets slow drains. For ground-floor flats we check floor levels and recommend raised base units. The air is humid through the monsoon, and new buildings can have damp patches in their first years, so we inspect walls before fixing wardrobes against them.',
      logistics:
        'The run from Tangra is roughly an hour, and often longer at peak hours. Measurement is booked ahead; finished units come on one truck and our installers assemble them inside the flat, so little cutting happens on site.',
      briefs: [
        'A semi-finished two-bedroom flat needing a full kitchen, wardrobes and a TV wall within a fixed budget.',
        'Compact storage for a young couple who both work from home and need a desk in the bedroom.',
        'Converting a spare room in a builder floor into a children’s study with a bunk bed and shelves.',
        'Refitting an older ground-floor house kitchen so it opens onto the living room.',
      ],
      style:
        'Light finishes work well in the mid-sized flats common here: pale laminates, a single feature wall and hidden storage that keeps rooms from feeling crowded. Mixed-use rooms, where one space serves as study, guest room and prayer corner, are well served by fold-down and sliding units.',
      landmarks: ['Madhyamgram Chowmatha crossing'],
      localities: ['Chowmatha', 'Madhyamgram station area', 'Bamangachhi'],
      faqs: [
        {
          question:
            'We bought a bare flat in a new Madhyamgram building. What should we do first?',
          answer:
            'Begin with measurement and a clear list of rooms. We then draw a 3D layout, itemise the estimate and fix electrical and plumbing points before any furniture is made. Check your society for rules on working hours, material lifts and debris removal before the team arrives.',
        },
        {
          question:
            'Will waterlogging near Madhyamgram affect a ground-floor flat?',
          answer:
            'It can if water reaches the floor. We check how high the floor sits and ask neighbours about past flooding. For such flats we choose moisture-resistant boards, raise the base units on plinths, and avoid solid wood at floor level.',
        },
        {
          question:
            'Is it practical to work with a studio based in Tangra for a Madhyamgram flat?',
          answer:
            'Yes. The road run is roughly an hour, so site visits are simple to plan. Units are made in our workshop and brought in one lot, which means less mess in your flat. We agree a visit calendar with you before work begins.',
        },
        {
          question:
            'Can you design a small flat so that two people can work from home?',
          answer:
            'Yes. We usually place a fold-away or wall-mounted desk in the bedroom and a second work surface in the living area, with cable management built in. The 3D visualisation shows how the rooms feel with both desks in use before we cut any boards.',
        },
      ],
    },
  },
  {
    slug: 'bhatpara',
    name: 'Bhatpara',
    district: 'North 24 Parganas',
    climate: 'tropical-wet',
    housing: ['mixed', 'heritage', 'independent'],
    nearby: ['naihati', 'halisahar', 'barrackpore', 'titagarh'],
    geo: { lat: 22.865, lng: 88.401 },
    profile: {
      summary:
        'Bhatpara lies by the Hooghly and has long been known both for Sanskrit scholarship and for jute mills along the river. The town includes areas such as Jagatdal and Kankinara and forms part of the old industrial belt north of Barrackpore.',
      housing:
        'The town mixes older mill-era quarters and brick houses with newer concrete buildings. Many families are second or third generation residents who have extended old houses upward, and a good number of homes still have courtyards, long corridors and shared walls. Apartment blocks are present but fewer than in Kolkata, so most requests are for house renovations room by room.',
      conditions:
        'Being beside the river means damp is a regular visitor, and older brick houses often show peeling plaster and rising damp at the base of walls. We look at the lower walls and any roof leaks during measurement before recommending built-in storage. Mill-era buildings can have lime plaster and uneven floors, so fittings are scribed to the wall rather than assumed square.',
      logistics:
        'This is a fair way up the river, so allow roughly an hour and a quarter by road, longer at rush hour. We arrange a measurement day well ahead and do not run a local office. Cabinets come ready-made from the Tangra workshop, and installers travel along to assemble them.',
      briefs: [
        'Renovating an old family house with a modern kitchen while keeping the courtyard and original doors.',
        'Replacing worn kitchen cabinets with moisture-resistant units in a riverside home that feels damp in monsoon.',
        'Adding built-in wardrobes and a small prayer niche to a joint-family bedroom in an old house.',
        'A tidy study and bookshelf for a family with a long tradition of teaching or scholarship.',
      ],
      style:
        'Older houses here reward restraint. Plain shutters in natural wood, lime-toned walls and storage built into existing recesses let the original structure show. Keep the loud finishes for small accents and avoid heavy cornices that fight old ceilings.',
      landmarks: ['Bhatpara Municipality'],
      localities: ['Kankinara', 'Jagatdal', 'Bhatpara town centre'],
      faqs: [
        {
          question:
            'Can modular furniture work in an old Bhatpara house with uneven walls?',
          answer:
            'Yes. We measure each wall rather than assume it is straight, and fit panels with scribed edges and filler strips. Where a wall is badly out of line or damp, we say so and suggest repairs first so the fittings last.',
        },
        {
          question:
            'My house is near the river and the walls sweat in monsoon. What do you advise?',
          answer:
            'Treat the wall or leak first, then use moisture-resistant boards and keep a small air gap behind tall units. We avoid fixing plain particle board against damp walls. During measurement we look at the base of walls and ceilings to judge what is needed.',
        },
        {
          question:
            'Do you work in Kankinara and Jagatdal as well as central Bhatpara?',
          answer:
            'We take up projects across the Bhatpara area, subject to a planned site visit. Distance within the town changes little for us, so please share your address and a convenient day, and a measurement slot will follow after confirming the schedule.',
        },
        {
          question:
            'How are old joint-family houses handled when several people share the decision?',
          answer:
            'We prepare one itemised estimate and a 3D design, so everyone sees the same plan. Changes are noted before sign-off, and the 45-day delivery period starts only after the design is approved. A written scope avoids later disagreement over rooms or finishes.',
        },
      ],
    },
  },
  {
    slug: 'kamarhati',
    name: 'Kamarhati',
    district: 'North 24 Parganas',
    climate: 'tropical-wet',
    housing: ['mixed', 'builder-floor', 'high-rise'],
    nearby: ['panihati', 'khardaha', 'barrackpore', 'kolkata'],
    geo: { lat: 22.681, lng: 88.374 },
    profile: {
      summary:
        'Kamarhati sits on the Hooghly just north of Kolkata and merges into the city across the Dum Dum and Baranagar side. Dakshineswar and Belgharia are the names most people know, and the area lies close to the city’s northern edge.',
      housing:
        'Because the municipality borders Kolkata so closely, it holds a dense mix: old riverside houses, jute-mill era quarters, builder floors and newer apartment buildings. Buyers are commonly Kolkata workers who want a flat just outside the city limit, along with older families renovating homes they have lived in for generations.',
      conditions:
        'Plots are small, lanes are often narrow, and many buildings stand close together, so natural light inside rooms can be limited. We plan lighting and pale finishes to compensate. Older ground-floor rooms near the river may have damp walls, so we inspect them at measurement and use moisture-resistant boards where needed.',
      logistics:
        'As one of the nearer northern towns, it is usually under an hour from Tangra, though peak hours slow it. We fix the first visit in advance. Truck access in narrow lanes is checked then, and units are carried in by hand where the vehicle cannot reach.',
      briefs: [
        'Brightening a dark ground-floor flat with reflective finishes, a lighter kitchen and recessed lighting.',
        'Making a small two-bedroom flat feel larger with sliding wardrobes and a wall-mounted dining table.',
        'Reworking the kitchen in an old riverside family home without moving the main plumbing line.',
        'A pooja unit and shoe storage fitted into a narrow entrance passage.',
      ],
      style:
        'Tight plots and shared walls call for clever space use. Pale colours, mirrored or glossy panels where light is scarce, and furniture that folds or slides make small rooms comfortable. Warm wood accents keep the look from feeling clinical.',
      landmarks: ['Dakshineswar Kali Temple'],
      localities: ['Belgharia', 'Dakshineswar', 'Ariadaha'],
      faqs: [
        {
          question:
            'Our Kamarhati flat gets little daylight. Can interiors fix that?',
          answer:
            'They can help. We use pale laminates, glossy or mirrored panels in selected spots, and layered lighting so the room is not reliant on one fixture. We cannot create windows, but a good plan makes a dim flat feel noticeably brighter.',
        },
        {
          question:
            'Can a truck reach narrow lanes near Dakshineswar or Belgharia?',
          answer:
            'Not always. We ask about road width and parking during the first visit. If a truck cannot reach the door, units are carried in smaller loads from the nearest point, and we plan extra time for it. Please tell us about any local vehicle restrictions.',
        },
        {
          question:
            'Is Kamarhati close enough that you can visit quickly for small changes?',
          answer:
            'It is close, but we do not offer same-day service. We schedule a visit in advance. For small changes after handover, tell us what needs attention and we will fix a date with the team that built the unit.',
        },
        {
          question:
            'What warranty comes with modular work in an older Kamarhati home?',
          answer:
            'Modular components and workmanship carry a 10-year warranty. Damp or structural problems in the building itself are not part of that cover, so we point out any such issues in writing before fitting, and suggest repair work if walls look unsound.',
        },
      ],
    },
  },
  {
    slug: 'titagarh',
    name: 'Titagarh',
    district: 'North 24 Parganas',
    climate: 'tropical-wet',
    housing: ['mixed', 'row-house', 'builder-floor'],
    nearby: ['barrackpore', 'khardaha', 'bhatpara', 'panihati'],
    geo: { lat: 22.739, lng: 88.375 },
    profile: {
      summary:
        'Titagarh is an industrial town on the east bank of the Hooghly, known for wagon building, paper and jute. Factory sirens and railway sidings are part of its character, and the Hindi-speaking mill community sits next to Bengali families in many wards.',
      housing:
        'Much of the housing is low-rise: workers’ quarters, row-style houses with shared walls and older brick buildings extended upward. Some plots have been redeveloped into small flat buildings in recent years. Residents here tend to put money into practical upgrades, such as a kitchen with proper storage or a bedroom that holds a family of four.',
      conditions:
        'Industrial air carries dust and soot, which settles on open shelves and glass, so closed storage and easy-clean finishes make sense. River humidity damages unprotected timber, and older shared-wall houses can have damp at ceiling junctions. We inspect walls and ceilings at measurement and choose moisture-resistant boards for kitchens and bathrooms.',
      logistics:
        'Rail crossings and the river road set the pace of the trip from Tangra, which is roughly an hour. Measurement happens on a pre-agreed day. Furniture is manufactured in our workshop, loaded onto a truck and put together at your house by installers who make the journey.',
      briefs: [
        'A kitchen with closed overhead cabinets and a chimney, suited to dusty air and daily cooking.',
        'Converting one room of a row house into two sleeping zones using partitions with built-in storage.',
        'Wardrobes and a work desk for a shift-working family who sleep in the day.',
        'A neat entrance shoe rack and pooja shelf in a house with a narrow door.',
      ],
      style:
        'Simple, hard-wearing and easy to clean fits best. Closed cabinets, matt laminates that hide fingerprints, and darker flooring that tolerates soot keep rooms looking tidy. Plain wood tones and one accent colour usually serve better than elaborate detailing.',
      landmarks: ['Titagarh railway station'],
      localities: [
        'Titagarh station area',
        'Titagarh Paper Mill area',
        'Titagarh Jute Mill area',
      ],
      faqs: [
        {
          question:
            'Industrial dust is a problem in Titagarh. What should we choose for the kitchen?',
          answer:
            'Closed cabinets, easy-wipe laminates and a good chimney help most. Avoid open shelves and textured panels that trap soot. We also recommend sealed edge banding so that dust and moisture cannot creep into the boards, and a simple weekly cleaning habit.',
        },
        {
          question:
            'Our Titagarh house has shared walls. Is that a problem for installation?',
          answer:
            'Not usually. We check the wall condition and avoid heavy drilling into walls that look weak or damp. Noise and dust are kept to agreed hours, and we speak to you about any impact on neighbours before the team starts.',
        },
        {
          question: 'Do you take on small jobs, like one kitchen, in Titagarh?',
          answer:
            'Yes. We take up single rooms as well as full homes. After measurement you get an itemised estimate for just that room, and the 45-day delivery window after design sign-off applies to it as well.',
        },
        {
          question:
            'Will the modular furniture survive river damp near the Hooghly?',
          answer:
            'Yes, if the right boards and hardware are used. We choose moisture-resistant boards, sealed edges and rust-resistant fittings for kitchens and bathrooms, and advise on ventilation. Our 10-year warranty covers the units and the fitting work, subject to the building itself being free of leaks.',
        },
      ],
    },
  },
  {
    slug: 'khardaha',
    name: 'Khardaha',
    district: 'North 24 Parganas',
    climate: 'tropical-wet',
    housing: ['heritage', 'independent', 'mixed'],
    nearby: ['panihati', 'kamarhati', 'titagarh', 'barrackpore'],
    geo: { lat: 22.717, lng: 88.375 },
    profile: {
      summary:
        'Khardaha is a quiet riverside town on the Hooghly, visited by Vaishnava pilgrims for its link to Nityananda and the Shyamsundar temple. The old town around the temple and ghats keeps a slower, residential feel compared with its busier neighbours.',
      housing:
        'The older core has pre-war family houses with thick walls, verandahs and tall windows, passed down within families and renovated in stages. Newer two- and three-storey houses and small flats fill the surrounding streets. Owners usually want to keep the older rooms while adding storage, bathrooms and a workable kitchen that suit present-day habits.',
      conditions:
        'Moisture off the river means old plaster often flakes or stains near the ground and under roofs. During measurement we check for seepage and roof leaks before planning built-ins. High ceilings in older houses suit loft storage, but we avoid fixing heavy units to weak plaster and use proper anchors on sound masonry.',
      logistics:
        'Up the river road from Tangra, the trip is roughly an hour, depending on traffic. Measurement dates are agreed first. Because old-town lanes can be tight, we ask where a truck may stop. Cabinets are built in the workshop and our fitters bring and assemble them.',
      briefs: [
        'Adding a bathroom and modern kitchen to an old family house without disturbing its verandah and tall windows.',
        'Built-in wardrobes and loft storage using the extra height of an older bedroom.',
        'A prayer room with a carved-style wooden unit and good ventilation for lamps and incense.',
        'Splitting a large old room into a study and guest area with a light partition.',
      ],
      style:
        'Because many houses here are old and valued, quiet materials work best: teak-toned veneers, cane inserts, off-white walls and brass or aged-finish handles. Let tall windows and original floors lead, and keep storage plain so it does not fight the architecture.',
      landmarks: ['Shyamsundar Temple, Khardaha'],
      localities: [
        'Shyamsundar temple area',
        'Khardaha ghat area',
        'Khardaha station area',
      ],
      faqs: [
        {
          question:
            'Can new storage be added to a Khardaha house with very high ceilings?',
          answer:
            'Yes. High ceilings are useful for loft cabinets above wardrobes and doors. We measure carefully, fix to sound masonry, and keep the upper units light. Items stored up high are best kept for occasional use, such as bedding or suitcases.',
        },
        {
          question:
            'Will modular fittings spoil the look of our old family house?',
          answer:
            'Not if they are planned with care. We design shutters in plain finishes, use the 3D visualisation to show how they sit against old arches, doors and windows, and avoid covering features you want to keep. You approve the design before anything is made.',
        },
        {
          question:
            'Is it easy to get modular units into the narrow lanes near the temple?',
          answer:
            'Often it is manageable. Trucks may stop on the nearest wide road, and units are carried in. Tell us about stairs and corners at the first visit and we will plan the cuts and packing so that pieces fit through your door.',
        },
        {
          question:
            'How should damp in an old riverside wall be handled before fitting a wardrobe?',
          answer:
            'Fix the source first, whether that is a roof leak, a pipe or rising damp. We note damp patches at measurement and advise repairs. Wardrobes are then fitted with a small gap from the wall and moisture-resistant boards at the back and base.',
        },
      ],
    },
  },
  {
    slug: 'panihati',
    name: 'Panihati',
    district: 'North 24 Parganas',
    climate: 'tropical-wet',
    housing: ['mixed', 'builder-floor', 'independent'],
    nearby: ['khardaha', 'kamarhati', 'titagarh', 'kolkata'],
    geo: { lat: 22.693, lng: 88.375 },
    profile: {
      summary:
        'Panihati is a riverbank town best known for the Danda Mahotsav, a Vaishnava festival of flattened rice and curd held on the ghat each year. The municipality takes in Sodepur and Ghola, and sits just north of Kolkata along the Hooghly and the Sealdah main line.',
      housing:
        'The older riverbank has long-standing family homes, while Sodepur and Ghola carry denser rows of two- and three-storey houses, builder floors and some apartment blocks. Families here often own the plot and rebuild upward, so interiors are usually planned for a joint household that may later add another floor. Many of these homes were built in stages, so the age of walls and services can differ from floor to floor.',
      conditions:
        'River humidity lingers through much of the year, and low spots near older drains can collect water in heavy rain. We ask about past waterlogging and check the base of ground-floor walls. Because many houses are rebuilt floor by floor, we also check the wiring and plumbing age before putting in new kitchens.',
      logistics:
        'Reaching this stretch of the river from Tangra usually takes roughly an hour, traffic permitting. We book measurement before anything else and then prepare a 3D design with an itemised estimate. Workshop-built units go by truck, with our own fitters joining the delivery.',
      briefs: [
        'A kitchen redo for a joint family needing more cabinets, a large chimney and separate zones for cooking and cleaning.',
        'First-floor extension rooms fitted with wardrobes and a study desk for growing children.',
        'A festive-ready living and dining area that can seat many guests without cluttering daily use.',
        'Upgrading old wiring and lighting at the same time as a bedroom and bathroom refit.',
      ],
      style:
        'Panihati homes host guests and festivals often, so sturdy seating, extendable dining tables and ample hidden storage matter. Light woods, soft whites and a pop of colour in cushions or shutters keep rooms cheerful without making them hard to maintain.',
      landmarks: ['Panihati ghat, venue of the Danda Mahotsav'],
      localities: ['Sodepur', 'Ghola', 'Panihati ghat area'],
      faqs: [
        {
          question:
            'We host many guests during Panihati festivals. How should the living room be planned?',
          answer:
            'Choose sturdy seating that can be rearranged, a dining table that extends, and closed storage for extra mattresses and utensils. We draw a layout with and without guests in the 3D view, so you can see that daily life is still comfortable.',
        },
        {
          question:
            'Is it better to rebuild floors first or do interiors first in a growing house?',
          answer:
            'Finish the structure and major services first, because drilling and dust will damage new interiors. If you plan another floor, tell us at the start so wiring, plumbing stubs and loads can be considered. We then phase the interiors for the floor you occupy.',
        },
        {
          question:
            'What should we check in old plumbing before a new kitchen in Sodepur or Ghola?',
          answer:
            'Check pipe condition, drainage slope and the position of the water inlet. Old pipes can leak behind new cabinets. We inspect what is visible at measurement and suggest replacement of doubtful lines before installation, since that is cheaper than opening finished work later.',
        },
        {
          question:
            'Will you take on a single bedroom in Panihati or only whole houses?',
          answer:
            'We take both. For one bedroom we measure the room, quote it on its own and keep to the same 45-day delivery after design sign-off. A whole-flat project is itemised room by room, so you can see what each room costs before you decide the scope.',
        },
      ],
    },
  },
  {
    slug: 'naihati',
    name: 'Naihati',
    district: 'North 24 Parganas',
    climate: 'tropical-wet',
    housing: ['heritage', 'mixed', 'independent'],
    nearby: ['halisahar', 'bhatpara', 'barrackpore', 'kanchrapara'],
    geo: { lat: 22.89, lng: 88.419 },
    profile: {
      summary:
        'Naihati is a Hooghly-side railway junction town and the birthplace of the novelist Bankim Chandra Chattopadhyay, whose ancestral home still draws visitors. Jute mills, rail workers and a busy commuter flow give it a lively, working-town character.',
      housing:
        'Naihati has many older family houses, often brick with high ceilings, alongside mill-era quarters and mid-size apartment blocks built near the station. Commuters to Kolkata choose compact flats, while longer-settled families remodel ancestral homes in phases. Buildings of very different ages stand side by side.',
      conditions:
        'River humidity and old plaster mean damp is the main site concern. We look at wall bases, roof junctions and bathroom walls during measurement. In older houses, ceilings may carry lime plaster that does not hold heavy loads, so units are anchored into sound masonry and lighter fittings are chosen above.',
      logistics:
        'Roughly an hour and a quarter separates the Tangra workshop from Naihati on a normal day, and station-road crowding can add to it. We schedule the first measurement in advance. Everything is made in Tangra, and our installers ride along with the delivery.',
      briefs: [
        'Renovating one wing of an ancestral house into a self-contained flat for a married son.',
        'A compact flat near the station fitted for daily commuters with shoe storage, a quick-breakfast counter and wardrobes.',
        'A study with a glass-fronted bookcase for a family proud of its literary links.',
        'Replacing a worn kitchen in a mill-era house with an easy-clean modular layout.',
      ],
      style:
        'Naihati’s literary and railway past suits understated interiors: wooden shelving, simple lines, soft lamp light and a few framed prints. In older houses, retain arched doors and tall windows and let new joinery follow their proportions.',
      landmarks: [
        'Bankim Bhita, the ancestral home of Bankim Chandra Chattopadhyay',
        'Naihati Junction',
      ],
      localities: ['Kanthalpara', 'Gouripur', 'Naihati Junction area'],
      faqs: [
        {
          question:
            'Can you convert part of an old Naihati house into a separate flat?',
          answer:
            'Yes, in terms of interiors. We design a kitchen, bathroom and storage for the new unit, but any structural change or separate entrance may need municipal approval. Please check this first. We then fit out the space to whatever has been sanctioned.',
        },
        {
          question:
            'We commute daily from Naihati. How can a small flat work better?',
          answer:
            'Plan by routine. A shoe and bag unit by the door, a compact kitchen with a breakfast counter and wardrobes with hanging space for office wear save time. Our 3D design shows the flow from door to bedroom so you can adjust it.',
        },
        {
          question:
            'Do old plastered ceilings in Naihati take loft cabinets safely?',
          answer:
            'Often only lightly. We tap and inspect ceilings and walls during measurement. If plaster is crumbling, we advise repair first and anchor fittings into sound masonry. Where we cannot be confident, we suggest floor-standing units instead of heavy overhead ones.',
        },
        {
          question:
            'How do you manage dust and mess when the family is living in the house?',
          answer:
            'Because modular units are made in Tangra, most cutting happens off site. On site we assemble, which is quieter and cleaner. We agree working hours and a room-by-room sequence so the family can keep using the rest of the house during installation.',
        },
      ],
    },
  },
  {
    slug: 'halisahar',
    name: 'Halisahar',
    district: 'North 24 Parganas',
    climate: 'tropical-wet',
    housing: ['independent', 'mixed', 'heritage'],
    nearby: ['naihati', 'kanchrapara', 'bhatpara', 'barrackpore'],
    geo: { lat: 22.945, lng: 88.42 },
    profile: {
      summary:
        'Halisahar, once called Kumarhatta, is where the Shakta poet Ramprasad Sen was born. It lies on the Hooghly between Naihati and Kanchrapara, and keeps the unhurried feel of a riverside town even though trains reach Sealdah regularly.',
      housing:
        'Independent houses on modest plots dominate, many a generation or two old and extended by the owner. A handful of older homes keep verandahs and courtyards, and small apartment buildings are appearing near the station. Most renovation work here is by families improving a house they own, usually one room or one floor at a time.',
      conditions:
        'Proximity to the Hooghly and the flat delta ground bring heavy damp in the monsoon, and older houses may show mould in corners and stained plaster below windows. We inspect these areas at measurement. For kitchens and bathrooms, moisture-resistant boards and ventilation are essential, and in ground-floor rooms we keep base units raised.',
      logistics:
        'Allow roughly one and a half hours from Tangra on a normal day, and more at rush hour. We fix the measurement visit in advance. Cabinets are made at the workshop, trucked up and assembled by our team.',
      briefs: [
        'Refitting the ground-floor kitchen of a family home with raised, moisture-resistant units.',
        'Dividing a large bedroom into sleeping and study areas for two school-going children.',
        'A prayer room with shelves for devotional books, a nod to the town’s musical devotional tradition.',
        'Wardrobes and an entrance unit for a new flat near the station.',
      ],
      style:
        'Halisahar suits calm, homely interiors. Think warm wood, plain walls, a small devotional corner and soft lighting. Where houses are older, simple cane or wooden panelling blends with what is there and avoids a sudden jump to a showroom look.',
      landmarks: ['Ramprasad Sen’s birthplace, Halisahar'],
      localities: [
        'Halisahar station area',
        'Kumarhatta',
        'Ramprasad Sen birthplace area',
      ],
      faqs: [
        {
          question:
            'Is a studio from Kolkata practical for a house in Halisahar?',
          answer:
            'Yes, with planning. Measurement and design happen early, with visits fixed in advance. Units are made in the Tangra workshop and trucked in, so on-site work is mostly assembly. Travel time is built into the schedule from the start.',
        },
        {
          question:
            'Mould appears in the corners of our Halisahar bedroom. Should we fit a wardrobe there?',
          answer:
            'Not before dealing with the cause. Mould points to damp or poor ventilation. We check at measurement and suggest repairing leaks, and improving airflow. Once the wall is dry, we can fit a wardrobe with a gap behind and moisture-resistant boards.',
        },
        {
          question:
            'Can we do the interior in stages as the family can afford it?',
          answer:
            'Yes. We prepare an itemised estimate, divided by room, so you can see the cost of each stage. We recommend planning the whole house layout first so later stages match. Each stage carries the 10-year warranty on modular components and workmanship.',
        },
        {
          question: 'Do we need to be present for installation in Halisahar?',
          answer:
            'Someone should be present on delivery day to receive units and guide placement. The installation team works to the approved design. We confirm dates beforehand, and a family member can sign off each room when work is complete.',
        },
      ],
    },
  },
];
