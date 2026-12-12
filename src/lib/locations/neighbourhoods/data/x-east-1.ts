import type { NeighbourhoodData } from '../types';

/** East Kolkata, first batch: the dense localities between Park Circus, Tangra and the EM Bypass. */
export const X_EAST_1_NEIGHBOURHOODS: NeighbourhoodData[] = [
  {
    slug: 'topsia',
    name: 'Topsia',
    city: 'kolkata',
    zone: 'East Kolkata',
    summary:
      'Topsia is an east Kolkata locality along Topsia Road, next to Tangra, where our own workshop stands. Small workshops and trades, including leather-related work in the wider area, sit close to homes, so living and working spaces often share the same lanes.',
    housingStock:
      'Homes here tend to be tightly packed. Tenanted old buildings and family-owned houses share lanes with newer small blocks, and the ground floor is often given over to a shop, godown or workshop. Floors have often been added in stages, so wall thickness, floor levels and wiring can differ from one room to the next. Owners usually renovate a home they already live in, and joint families often share one building across floors.',
    homes: [
      {
        type: 'Family-owned floor in a multi-storey house',
        size: '700–1,200 sq ft (2–3 BHK)',
        note: 'Owners ask for a full refit of kitchen and bathrooms, plus wardrobes that make small bedrooms usable for a larger household.',
      },
      {
        type: 'Small apartment block flat',
        size: '650–1,100 sq ft (2–3 BHK)',
        note: 'Buyers usually want a compact turnkey fit-out with storage built into every spare wall.',
      },
      {
        type: 'Home above a shop or workshop',
        size: '600–1,000 sq ft (1–2 BHK)',
        note: 'These owners want the living floor separated clearly from the business below, with good ventilation and easy-to-clean surfaces.',
      },
    ],
    briefs: [
      'Rewire an extended family home and add modular storage so that each generation has proper wardrobe space in its own room.',
      'Replace a cramped kitchen with a slim modular layout that includes a chimney vent, since cooking for many people is routine.',
      'Fix uneven floor levels and damp patches in the bathrooms of a house that has been added to over the years, with fresh waterproofing and tiles.',
      'Fit a pooja shelf and a crockery unit into a narrow living room without blocking the single window.',
    ],
    access:
      'Lanes off the main road can be narrow and busy with goods vehicles, so we agree delivery times in advance. Many buildings of this size have no lift, so boards are carried up by hand. Our workshop is a short drive away, which helps with quick adjustments. Check parking and any building rules at the site visit.',
    style:
      'Practical, hard-wearing choices suit this part of the city: laminates and boards that wipe clean, light colours that bounce daylight into small rooms, and full-height storage. Simple lines work better than heavy mouldings in homes where space is tight.',
    landmarks: ['Topsia Road'],
    nearby: ['tangra', 'tiljala', 'chingrighata', 'park-circus', 'em-bypass'],
    faqs: [
      {
        question:
          'Floors were added to our house in stages. Does that change how you plan?',
        answer:
          'It does. Rooms in staged additions seldom line up, so each one is measured and drawn on its own, and units are cut to what is really there. We also look at wiring and damp as we go. Structural questions about older additions remain with your engineer and building rules.',
      },
      {
        question:
          'Does being close to your Tangra workshop make a difference for Topsia homes?',
        answer:
          'It helps with logistics. Panels and fittings travel a short distance, so visits for adjustments or a missing piece are quicker. The 45-day delivery after design sign-off applies the same way as elsewhere, and we still check lanes and parking at the visit.',
      },
      {
        question:
          'Should I worry about damp when renovating an older home here?',
        answer:
          'Damp is worth checking in any older ground-floor or lower-floor home. We look for damp walls and weak waterproofing at the site visit. We usually suggest moisture-resistant boards and proper bathroom waterproofing, and we advise against fixing wood directly onto walls that show seepage.',
      },
    ],
    geo: { lat: 22.543, lng: 88.397 },
  },
  {
    slug: 'tiljala',
    name: 'Tiljala',
    city: 'kolkata',
    zone: 'East Kolkata',
    summary:
      'Tiljala lies south-east of Park Circus, with Topsia to its north and Ballygunge Phari to its south-west. Small plots, narrow roads and family houses shaped by relatives living together give it a tight, settled character.',
    housingStock:
      'Many houses are tall and narrow, built on small plots and shared across floors by relatives. Newer apartment blocks have replaced some older homes and are usually low to mid-rise, with limited common space. Because plots are small, wall-to-wall planning matters, and many owners prefer to renovate floor by floor instead of moving.',
    homes: [
      {
        type: 'Narrow family house floor',
        size: '600–1,100 sq ft (2–3 BHK)',
        note: 'Families ask for better storage and a fresh kitchen without changing the staircase or room positions.',
      },
      {
        type: 'Newer small apartment',
        size: '700–1,150 sq ft (2–3 BHK)',
        note: 'Buyers want a turnkey interior with bedroom wardrobes, a TV wall and a compact dining corner.',
      },
      {
        type: 'Ground-floor or first-floor home with shared entry',
        size: '550–900 sq ft (1–2 BHK)',
        note: 'Owners ask for protected, moisture-resistant finishes and simple lock-up storage.',
      },
    ],
    briefs: [
      'Reorganise a two-bedroom home so that a married son can have a private room, using sliding-door wardrobes to save floor space.',
      'Replace old kitchen shelving with tall units that use wall height instead of floor area.',
      'Re-do a small bathroom with proper waterproofing and a dry zone, since several people share it every morning.',
      'Fit a study desk into a living room corner for a student, with shelves above and drawers below.',
    ],
    access:
      'Roads inside the locality are narrow and busy, so bigger vehicles may have to wait at the nearest wide point and panels are carried the rest of the way. Many houses have steep, narrow staircases, which limits the size of boards we can take up in one piece. We confirm entry routes and any neighbour or society conditions at the site measurement, then plan cutting and assembly to match.',
    style:
      'Bright, simple interiors make narrow homes feel wider: pale walls, mirror or glass accents near the entrance and fitted storage that avoids sticking out. Pick fewer, larger pieces over many small ones so the room still has walking space.',
    landmarks: ['Tiljala Road'],
    nearby: [
      'park-circus',
      'topsia',
      'picnic-garden',
      'ballygunge-phari',
      'beniapukur',
    ],
    faqs: [
      {
        question:
          'My house has a narrow staircase. How do you bring wardrobes and kitchen units in?',
        answer:
          'We measure the stairs and doorways at the site visit, then have panels cut in sizes that pass through them. Units are assembled inside the room. Anything that cannot be carried up is built in place from smaller parts, so a tight stair rarely stops a project.',
      },
      {
        question: 'Can one floor be done at a time while the family stays on?',
        answer:
          'Yes, many households do it this way. Cutting and drilling are kept to fixed hours and dust is sealed off from the floors in use. Each floor is its own job with its own estimate, so the work can be spread over months if that suits you.',
      },
      {
        question:
          'Do you handle small flats in the newer apartment blocks here?',
        answer:
          'Yes. Flats in new blocks arrive with bare finishes, so we plan the full interior: wardrobes, kitchen, bathroom fittings and lighting points. After a free consultation and site measurement you get an itemised estimate and a 3D visualisation, and delivery follows within 45 days of design sign-off.',
      },
    ],
    geo: { lat: 22.527, lng: 88.386 },
  },
  {
    slug: 'picnic-garden',
    name: 'Picnic Garden',
    city: 'kolkata',
    zone: 'East Kolkata',
    summary:
      'Picnic Garden is a compact residential pocket in east Kolkata, reached from the Tiljala and Topsia side and lying roughly towards the EM Bypass. Its small plots, lanes and low-rise buildings mean most homes are renovated one floor at a time.',
    housingStock:
      'The area is a patchwork of small old houses, mid-sized apartment buildings of a few floors and newer blocks with parking at ground level. Plots are modest, so even standalone houses are often split between brothers or cousins. Buildings put up decades ago often have lower ceilings and thinner walls than newer ones, so check heights room by room. Redevelopment tends to be plot by plot rather than in big layouts, so each building has its own rules.',
    homes: [
      {
        type: 'Older house shared among relatives',
        size: '800–1,300 sq ft (2–3 BHK)',
        note: 'Owners ask for each household to get its own kitchen and bath refit while keeping a shared entrance and stair.',
      },
      {
        type: 'Mid-sized apartment block flat',
        size: '850–1,300 sq ft (2–3 BHK)',
        note: 'Typical briefs cover bedroom wardrobes, a modular kitchen and a feature wall in the living room.',
      },
      {
        type: 'Newer block flat with ground-floor parking',
        size: '900–1,400 sq ft (3 BHK)',
        note: 'Buyers want a complete turnkey fit-out, often with a study nook and a balcony seating corner.',
      },
    ],
    briefs: [
      'Raise the apparent height of a low-ceiling room with light colours, slim wardrobes and well-placed cove lighting.',
      'Give a divided family house two separate kitchens, each with its own exhaust, without touching the shared staircase.',
      'Replace old wiring and switchboards while fitting new lights, since older buildings often have limited sockets.',
      'Fit a balcony bench with hidden storage in a newer flat that has a small covered balcony.',
    ],
    access:
      'Internal roads are mostly single-lane with parked cars and two-wheelers along both sides, so we plan deliveries for off-peak hours where possible. Newer blocks usually have a lift, but we measure it before ordering long panels. Smaller buildings may have none. Check with your society about material-movement hours and any deposit they require before work begins.',
    style:
      'Clean, modern interiors with warm lighting work well here, especially where ceilings are lower. Light wood tones, handle-less cabinets and a single accent wall give a tidy look without crowding the room.',
    landmarks: ['Picnic Garden Road'],
    nearby: [
      'tiljala',
      'topsia',
      'ballygunge-phari',
      'em-bypass',
      'park-circus',
    ],
    faqs: [
      {
        question:
          'The ceilings in my older flat are low. Can wardrobes still reach the top?',
        answer:
          'Yes. We measure floor to ceiling at several points because slabs are not always level, then scribe the tops of the units to fit. Slim full-height doors with a small gap to the ceiling work well, and bright finishes keep the room from feeling closed in.',
      },
      {
        question:
          'Our house is split between two brothers. Can the work be scoped separately for each side?',
        answer:
          'Yes, each side can be its own job, with a separate scope and itemised estimate. Common areas such as stairs and entrances are agreed beforehand with everyone involved, so that work in one part does not hold up or damage another.',
      },
      {
        question:
          'Who arranges permission for material delivery in my building?',
        answer:
          'Your society or owner usually grants this, and we advise asking before the delivery date. We tell you what we plan to bring, how large it is and which hours suit us, so you can ask for the right approval. Our team handles the carry-in and clean-up.',
      },
    ],
    geo: { lat: 22.536, lng: 88.392 },
  },
  {
    slug: 'park-circus',
    name: 'Park Circus',
    city: 'kolkata',
    zone: 'East Kolkata',
    summary:
      'Park Circus is a busy junction district where roads from several directions meet at the Seven Point crossing, beside Park Circus Maidan. It has its own railway station and links the older eastern neighbourhoods with Ballygunge and the area towards Sealdah.',
    housingStock:
      'The area has a long-settled feel, with older multi-storey buildings along the main roads, apartment blocks from the middle of the last century and some newer buildings that replaced earlier houses. Flat sizes vary a lot from block to block, and side lanes hold smaller family houses. Shops and offices often occupy the lower floors, so a residential flat may sit above commercial space.',
    homes: [
      {
        type: 'Mid-century apartment block flat',
        size: '850–1,400 sq ft (2–3 BHK)',
        note: 'Owners often want full kitchen and bathroom refits while keeping the room layout and generous windows.',
      },
      {
        type: 'Old house floor on a side lane',
        size: '700–1,200 sq ft (2–3 BHK)',
        note: 'Families ask for better storage, new wiring and a bright, easy-to-clean kitchen.',
      },
      {
        type: 'Newer redevelopment flat',
        size: '1,000–1,600 sq ft (3 BHK)',
        note: 'Buyers usually want a complete turnkey interior, with wardrobes in every bedroom and a proper dining area.',
      },
    ],
    briefs: [
      'Refit a kitchen in a mid-century block with modern modular units while keeping the existing window and plumbing positions.',
      'Add a guest bedroom with fitted wardrobes by converting a spare store room in a larger flat.',
      'Rewire an older flat for modern loads such as ACs, with neater switchboards and concealed conduits where walls allow.',
      'Create a formal living and dining area for a family that hosts many guests during festivals.',
    ],
    access:
      'Main roads here carry heavy traffic and the Seven Point crossing is often busy, so delivery timing needs care. Older blocks may have small or slow lifts, and some have narrow stairwells, which affects how panels reach upper floors. Flats above commercial space may share an entrance, so check access hours with building management before work starts.',
    style:
      'Spacious older flats here suit a warm, traditional-leaning style: darker wood tones, brass-finish handles and soft cream walls. Where flats are newer, cleaner modern lines with light wood and lots of storage work better, especially when kept consistent from room to room.',
    landmarks: ['Park Circus Seven Point crossing', 'Park Circus Maidan'],
    nearby: ['tiljala', 'beniapukur', 'ballygunge', 'picnic-garden', 'entally'],
    faqs: [
      {
        question: 'My flat is over shops. What changes in how you work?',
        answer:
          'We agree working hours and material routes with the building management, because shared entrances and stairs are common. Noise and dust are kept to the permitted hours, and lift use is planned beforehand. We also check wiring and water lines, which may be shared with other floors.',
      },
      {
        question:
          'My mid-century flat has big rooms but little storage. What do you suggest?',
        answer:
          'High ceilings and large rooms let us fit tall wardrobes with loft storage, a utility cupboard in the passage and a pantry unit in the kitchen. We measure the flat, then plan storage that matches the original room proportions instead of making it look crowded.',
      },
      {
        question:
          'How do you deal with heavy traffic around Seven Point when delivering?',
        answer:
          'We book delivery slots outside the busiest hours and use smaller vehicles where needed. Loading near the building depends on the lane and society rules, so we check these at the site visit. If timing is tight, we split the delivery into more than one trip rather than risk a blocked road.',
      },
    ],
    geo: { lat: 22.537, lng: 88.372 },
    pin: ['700017'],
  },
  {
    slug: 'narkeldanga',
    name: 'Narkeldanga',
    city: 'kolkata',
    zone: 'East Kolkata',
    summary:
      'Narkeldanga lies in the north-east of central Kolkata around Narkeldanga Main Road, with Phoolbagan and Beliaghata as its neighbours. It is a long-built, densely settled area of lanes, small blocks and shops, where most renovation happens inside buildings that families already know.',
    housingStock:
      'Narkeldanga is a densely settled neighbourhood of older houses, small apartment blocks and flats above shops. Many buildings have been repaired and extended over time, so floors may not line up and wiring is often layered. Redevelopment tends to happen gradually, one plot at a time. Renovation here usually means working within a building you already know well.',
    homes: [
      {
        type: 'Older house floor',
        size: '650–1,100 sq ft (2–3 BHK)',
        note: 'Families want a modern kitchen, new bathrooms and wardrobes that suit rooms of unusual shape.',
      },
      {
        type: 'Small apartment block flat',
        size: '700–1,100 sq ft (2–3 BHK)',
        note: 'Owners want built-in storage in every bedroom and a living room that still works when relatives visit.',
      },
      {
        type: 'Flat above a shop on a main road',
        size: '600–1,000 sq ft (1–2 BHK)',
        note: 'These owners want noise-aware planning, good ventilation and easy-clean surfaces for street-facing rooms.',
      },
    ],
    briefs: [
      'Reshape an oddly proportioned room with built-in wardrobes that follow its walls instead of forcing standard sizes.',
      'Replace worn bathroom tiles and pipework in a house where several floors share vertical drains.',
      'Fit a compact modular kitchen with a chimney and a slim pantry into a former store room.',
      'Add a quiet study corner to a street-facing flat, using wall panelling that helps soften road noise.',
    ],
    access:
      'Lanes are narrow and buildings sit close together, so material is often unloaded on the main road and carried the last stretch. Older staircases can be steep and tight. Before any demolition, check shared-wall and shared-drain arrangements with neighbours. Stair widths and door heights are noted at the site measurement.',
    style:
      'Functional and tidy suits this area: fitted storage, wipe-clean laminates and soft white or pale-grey walls that reflect light in rooms that have small windows. A little wood grain adds warmth without making the room feel heavy.',
    landmarks: ['Narkeldanga Main Road'],
    nearby: ['phoolbagan', 'beliaghata', 'ultadanga', 'maniktala', 'sealdah'],
    faqs: [
      {
        question:
          'Several floors in my building share drains. Does that complicate bathroom work?',
        answer:
          'It can. We check which lines are shared, then plan to leave them in place unless your society and neighbours agree. New waterproofing, tiles and fittings are done around the existing drains. If a drain needs repair, we flag it early so you can decide with the other owners.',
      },
      {
        question:
          'Will noise from the road make interiors harder in a street-facing flat?',
        answer:
          'Road noise cannot be removed entirely, but good choices help. Well-fitted windows, soft furnishings, wall panelling and bedroom placement away from the street all reduce it. We discuss these at the design stage and show the layout in the 3D visualisation before you commit.',
      },
      {
        question: 'Do you take up renovation of an old house in Narkeldanga?',
        answer:
          'Yes. We take up interior renovation in older houses: first a free consultation and site measurement, then checks on wiring, damp and room shapes, then an itemised estimate. Structural work stays with your engineer and the municipal rules.',
      },
    ],
    geo: { lat: 22.571, lng: 88.388 },
    pin: ['700011'],
  },
  {
    slug: 'beniapukur',
    name: 'Beniapukur',
    city: 'kolkata',
    zone: 'East Kolkata',
    summary:
      'Beniapukur is an old locality in east-central Kolkata, close to Entally and Park Circus, with Tangra and Topsia on its eastern side. Homes, small workshops and godowns share its crowded roads and lanes.',
    housingStock:
      'The housing is mixed: older tenement-style buildings, family houses of two or three floors, and a few newer small apartment blocks. Workshops, small units and godowns sit near homes, and some families live above their own business. Plots are tight, so owners usually improve what they have instead of rebuilding.',
    homes: [
      {
        type: 'Old tenement-style building flat',
        size: '450–850 sq ft (1–2 BHK)',
        note: 'Occupants ask for a new kitchen, new bathroom and extra storage in a small footprint.',
      },
      {
        type: 'Family house floor',
        size: '700–1,200 sq ft (2–3 BHK)',
        note: 'Owners want a complete refit of one floor while the rest of the family stays in the house.',
      },
      {
        type: 'Newer small-block apartment',
        size: '700–1,100 sq ft (2–3 BHK)',
        note: 'Buyers want turnkey interiors with compact wardrobes and a dining nook inside the living room.',
      },
    ],
    briefs: [
      'Turn a small one-bedroom home into a tidy, functional space with a fold-away dining table and loft storage over the passage.',
      'Redo a damp-prone kitchen with a new sink counter, sealed joints, waterproof boards and a working exhaust.',
      'Separate the living area from a home-based business with a partition and a sound-softening finish.',
      'Fit slim wardrobes in a narrow bedroom without blocking the door swing or the only window.',
    ],
    access:
      'Streets here are narrow, frequently shared by workshop trucks and handcarts, so delivery windows are short. Smaller buildings may lack lifts, and stair widths vary widely. We usually unload at the nearest practical point and carry the rest. Because homes and businesses share buildings, agree working hours with neighbours first to keep the project smooth.',
    style:
      'Keep it light, simple and durable. Pale colours, fitted furniture that doubles as storage and wipe-clean surfaces make small homes more comfortable. Avoid heavy dark finishes in rooms that get little daylight, and plan lighting carefully instead.',
    landmarks: ['Park Circus Maidan'],
    nearby: ['entally', 'park-circus', 'tiljala', 'tangra', 'topsia'],
    faqs: [
      {
        question:
          'Our flat is tiny. Will new interiors just make it feel fuller?',
        answer:
          'Not if it is planned with care; small flats gain a lot from it. We use full-height storage, fold-down tables, slim shutters and light finishes, then show the arrangement in the 3D visualisation before work starts. The aim is more usable floor space, not more furniture, so rooms stay open.',
      },
      {
        question:
          'Can you work around a small business that operates from my home?',
        answer:
          'We can plan for that. We separate the living and work areas with partitions or storage walls, choose durable finishes where customers or goods pass through, and agree working hours so the business is not stopped. Please tell us how you use the space at the first consultation.',
      },
      {
        question: 'How is seepage handled in older buildings here?',
        answer:
          'We inspect walls and ceilings for damp when we visit. Seepage coming from outside or from upper floors is best fixed by the owner or society before interiors go in. Within our own scope we waterproof wet areas and use waterproof boards.',
      },
    ],
    geo: { lat: 22.549, lng: 88.382 },
  },
  {
    slug: 'chingrighata',
    name: 'Chingrighata',
    city: 'kolkata',
    zone: 'East Kolkata',
    summary:
      'Chingrighata is a busy crossing on the EM Bypass in eastern Kolkata, marked by its flyover. Residential lanes run off both sides of the main road, with Topsia and Tangra to the west.',
    housingStock:
      'Housing is a blend of older family houses in the interior lanes, small apartment blocks of three to five floors, and larger newer buildings facing the Bypass. Parts of east Kolkata are low and flat, so ask neighbours whether ground-floor homes in your lane have had water entering during heavy rain. Flats near the main road tend to be newer than those inside the lanes.',
    homes: [
      {
        type: 'Older house floor in the interior lanes',
        size: '650–1,100 sq ft (2–3 BHK)',
        note: 'Owners ask for moisture-resistant fittings, tiled lower walls in damp-prone rooms and fresh wardrobes.',
      },
      {
        type: 'Small apartment block flat',
        size: '750–1,150 sq ft (2–3 BHK)',
        note: 'Typical briefs are modular kitchens, wardrobes and a dining corner within the living area.',
      },
      {
        type: 'Larger flat facing the Bypass',
        size: '1,000–1,600 sq ft (3 BHK)',
        note: 'Buyers want turnkey interiors with wardrobes, a study nook and a balcony seating area.',
      },
    ],
    briefs: [
      'Set ground-floor wardrobes and kitchen units on a raised base with sealed lower panels, in case rainwater has ever entered the house.',
      'Block out road noise in a Bypass-facing flat with well-fitted windows, heavier curtains and a quieter bedroom layout.',
      'Create a compact kitchen with a utility corner for a family that cooks at home and does its own laundry.',
      'Add a work-from-home desk with shelves and cable management to a spare bedroom.',
    ],
    access:
      'Loading straight on the Bypass is hard because of constant traffic, so we agree a time and a nearby stopping point and carry the rest. Lane entrances can be narrow. Buildings facing the road usually have lifts while many older lane houses do not, so entry routes are measured in advance.',
    style:
      'Keep surfaces plain and easy to wipe, with light finishes and handle-less units. In ground-floor homes, keep lower storage raised and sealed, and use warmer wood and soft lighting higher up.',
    landmarks: ['Chingrighata flyover', 'EM Bypass'],
    nearby: ['em-bypass', 'topsia', 'tangra', 'chowbaga', 'beliaghata'],
    faqs: [
      {
        question:
          'My ground-floor home has been waterlogged before. What materials do you advise?',
        answer:
          'We suggest waterproof or treated boards for lower units, with base cabinets raised on supports. Tile or stone suits floors and lower walls. Please tell us at the site visit about any flooding history so the lower storage can be planned around it.',
      },
      {
        question: 'Can you reduce road noise in a flat facing the Bypass?',
        answer:
          'Noise from the Bypass cannot be fully removed, but it can be reduced. We look at window fit, bedroom position, curtain weight and soft wall finishes, then advise what is practical. The 3D visualisation helps you see the room layout before any work starts.',
      },
      {
        question:
          'Do you handle both lane houses and Bypass-facing apartments here?',
        answer:
          'Yes. Lane houses need careful damp and wiring checks, while newer Bypass flats usually need a full turnkey plan. Both start with a free consultation and site measurement, then an itemised estimate; delivery is within 45 days of design sign-off.',
      },
    ],
    geo: { lat: 22.549, lng: 88.407 },
  },
  {
    slug: 'chowbaga',
    name: 'Chowbaga',
    city: 'kolkata',
    zone: 'East Kolkata',
    summary:
      'Chowbaga lies east of the EM Bypass, on the fringe of the East Kolkata Wetlands. Ponds, fisheries and open land around it set it apart from the packed lanes of the older city.',
    housingStock:
      'Housing here is generally newer than in the older core: independent houses on small and medium plots, low-rise apartment blocks and a few rows of two-storey homes built by families for themselves. Roads are less regular than in the older city. Some owners take a house at shell stage, so interiors can start from bare walls.',
    homes: [
      {
        type: 'Independent two-storey house',
        size: '1,100–2,000 sq ft (3–4 BHK)',
        note: 'Owners ask for complete interiors including kitchen, wardrobes, pooja unit and a ground-floor guest area.',
      },
      {
        type: 'Low-rise apartment',
        size: '800–1,300 sq ft (2–3 BHK)',
        note: 'Buyers want turnkey fit-outs with modular kitchens and good bedroom storage.',
      },
      {
        type: 'Newly built shell home',
        size: '900–1,800 sq ft (2–4 BHK)',
        note: 'Owners handing over a bare house want one team to plan, build and fit everything from floor to ceiling.',
      },
    ],
    briefs: [
      'Plan an entire newly built house from bare shell, from wardrobes and kitchen to lighting points and a pooja unit.',
      'Select moisture-resistant boards and ventilation for a house close to wetlands, where humidity runs higher than in the city centre.',
      'Fit mosquito-screened windows and sealed kitchen cabinets, which many homes near water bodies find useful.',
      'Create a family lounge and a small home office in a two-storey house with a spare room on the upper floor.',
    ],
    access:
      'Approach roads can be narrower or less finished than in the older city, and some lanes may be hard to use after heavy rain, so deliveries are planned around the weather. Independent houses usually let a vehicle reach the gate; apartment blocks may need coordination with the society. We check the route at the site visit.',
    style:
      'Open, airy interiors work well in newer houses here: light floors, plenty of daylight and simple wood tones. Choose materials that tolerate humidity, such as moisture-resistant boards and sealed edges, and keep ventilation in mind when placing storage.',
    landmarks: ['East Kolkata Wetlands', 'EM Bypass'],
    nearby: ['chingrighata', 'em-bypass', 'anandapur', 'tangra', 'topsia'],
    faqs: [
      {
        question:
          'Is humidity near the wetlands a problem for modular furniture?',
        answer:
          'Humidity matters more near water, so we recommend moisture-resistant boards, sealed edges and good ventilation behind wardrobes. With those choices, modular furniture performs well. All our modular components and workmanship carry a 10-year warranty, and we explain care steps for humid months at handover.',
      },
      {
        question:
          'I have just built a new house here. Can you do the full interiors?',
        answer:
          'A new shell is the simplest case for turnkey work: after a free consultation and site measurement, we prepare an itemised estimate and a 3D visualisation, then build and fit the interiors. Delivery is within 45 days of design sign-off. Electrical and plumbing points are planned together.',
      },
      {
        question:
          'Can materials reach my house if the lane is rough after rain?',
        answer:
          'We look at the approach on our first visit and book deliveries for dry days where possible. If the last stretch is poor, panels are hand-carried from the nearest point a vehicle can reach. Tell us about any seasonal waterlogging so we can time deliveries sensibly.',
      },
    ],
    geo: { lat: 22.531, lng: 88.412 },
  },
];
