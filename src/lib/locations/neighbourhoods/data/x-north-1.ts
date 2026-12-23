import type { NeighbourhoodData } from '../types';

/** North Kolkata, extra batch: the old riverside and trading quarters, and the northern edge of the city. */
export const X_NORTH_1_NEIGHBOURHOODS: NeighbourhoodData[] = [
  {
    slug: 'sovabazar',
    name: 'Sovabazar',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Sovabazar grew up beside the Hooghly in the eighteenth century, and its lanes still hold old family mansions and their ritual courtyards. Ahiritola ghat is close by on the river, with Shyambazar to the north-east.',
    housingStock:
      'Much of the area is made of old courtyard houses with a central open space, lime-plastered walls and deep verandas, now often split among several branches of one family. Between them sit small mid-century flats of three or four floors and a few newer buildings on cleared plots. Ownership can be shared or disputed, so renovation here often starts with agreeing who pays for what.',
    homes: [
      {
        type: 'Share of an old courtyard house',
        size: '700–1,300 sq ft (2–3 BHK)',
        note: 'Families usually want one section made liveable and dry, with a proper kitchen and bathroom added, while the shared courtyard stays untouched.',
      },
      {
        type: 'Mid-century walk-up flat',
        size: '600–950 sq ft (2 BHK)',
        note: 'Owners ask for compact storage, a rebuilt kitchen and new bathroom fittings in rooms that were planned for a smaller household.',
      },
      {
        type: 'Newer building on a cleared plot',
        size: '850–1,300 sq ft (2–3 BHK)',
        note: 'These flats come bare, so buyers want a complete interior package with wardrobes in every bedroom.',
      },
    ],
    briefs: [
      'Rebuild a kitchen in an old house after repairing damp walls, using moisture-resistant carcasses and a chimney duct routed where the structure allows.',
      'Turn a high-ceilinged front room, once a family sitting hall, into a living space with fitted storage and a clear, uncluttered layout.',
      'Create a separate unit with its own bathroom for a married son, within a house that still shares a single entrance.',
      'Fit a pooja alcove and a display shelf for brass and inherited pieces without cutting into thick original walls.',
    ],
    access:
      'Lanes off the main road can be too narrow for a loaded van, so panels may be carried in on foot from the nearest stopping point. Old houses often have steep, tight stairs and no lift, which shapes how large a wardrobe can be made in one piece. Neighbours and joint owners usually need to agree on noisy work hours, and we plan around that.',
    style:
      'A restrained look works here: warm teak-toned laminates, off-white walls and a few cane or brass touches that echo the older rooms. Tall ceilings reward slim, floor-to-ceiling storage rather than heavy ornate furniture.',
    landmarks: ['Sovabazar Rajbari', 'Ahiritola Ghat'],
    nearby: ['bagbazar', 'shyambazar', 'girish-park', 'hatibagan', 'chitpur'],
    faqs: [
      {
        question:
          'Can an old courtyard house in Sovabazar be renovated without touching the main structure?',
        answer:
          'Usually the work is surface and service level: new flooring, wiring, plumbing, fitted storage and a rebuilt kitchen. We note wall damp and roof leaks at the site measurement. Any wall removal or load question must go to a structural engineer, and older heritage-minded owners should also check local rules.',
      },
      {
        question: 'How do you manage deliveries in narrow Sovabazar lanes?',
        answer:
          'We check the lane width and nearest standing point at the site visit. Panels are cut to sizes that suit the stairs and can be hand-carried the last stretch. Delivery slots are arranged with neighbours in mind, since a van may block the whole lane for a short while.',
      },
      {
        question:
          'Several family members own our house. Do all of them need to agree?',
        answer:
          'For a sensible project, yes. We prepare the itemised estimate for the portion you control and ask that owners confirm the scope in writing before work begins. This avoids stoppages halfway. We do not advise on property rights, so a lawyer should settle ownership questions first.',
      },
    ],
    geo: { lat: 22.599, lng: 88.364 },
  },
  {
    slug: 'bagbazar',
    name: 'Bagbazar',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Bagbazar runs along the Hooghly bank north of Sovabazar, a quarter of ghats, canal and narrow lanes. Its Durga Puja, a Holy Mother connection and Sister Nivedita’s old lane give it a strong cultural identity.',
    housingStock:
      'Houses here are mostly old, two- and three-storey family buildings packed along lanes, with a smaller number of apartment blocks of later decades. Walls are often brick in lime mortar, and closeness to the river means damp at ground level is common. Many homes pass within a family rather than being sold, so renovations are usually careful, partial and phased.',
    homes: [
      {
        type: 'Old family house floor',
        size: '650–1,200 sq ft (2–3 BHK)',
        note: 'Owners generally ask for dampness treatment first, then a modern kitchen and a bathroom brought up to current standards.',
      },
      {
        type: 'Small apartment block flat',
        size: '550–900 sq ft (1–2 BHK)',
        note: 'Residents want smart use of limited space, such as a sofa-cum-storage unit and a loft above the entrance.',
      },
      {
        type: 'Flat above a ground-floor shop',
        size: '500–850 sq ft (1–2 BHK)',
        note: 'Households ask for better light, ventilation and sound separation from the street below.',
      },
    ],
    briefs: [
      'Treat rising damp on a ground-level wall near the river before fitting any wooden panelling, then add waterproof skirting and a drained base.',
      'Combine a dark, small kitchen with a nearby veranda to make a brighter cooking space with a back-to-wall counter and open shelves.',
      'Add a wardrobe wall and a foldable study desk to a small bedroom shared by two children.',
      'Fit a compact altar for festive days and a larger display shelf for Puja idols and photographs.',
    ],
    access:
      'Roads close to the river can be tight and crowded during the festive season, so large deliveries are best done well before Puja or on quieter days. Old houses may have narrow doorways and winding stairs, which limits panel sizes. Where flats share a single entrance, we confirm timings with neighbours and carry out work in daylight hours.',
    style:
      'Warm wood finishes, light walls and simple lines suit the old brickwork and small rooms. Ventilation and daylight matter more than ornament: pale ceilings, open shelving and a few terracotta or cane accents tend to work better than a heavy, dark palette.',
    landmarks: [
      'Bagbazar Ghat',
      'Holy Mother’s House (Udbodhan)',
      'Bagbazar Sarbojanin Durgotsav',
    ],
    nearby: ['sovabazar', 'shyambazar', 'girish-park', 'cossipore'],
    faqs: [
      {
        question: 'Do you treat damp before fitting new interiors in Bagbazar?',
        answer:
          'Damp is checked at the site measurement, and we flag walls where moisture shows. Waterproofing and repairs are done first, because fitting wood or paint over a wet wall fails quickly. Cause of damp, such as a roof leak or a rising wall, decides the right treatment and how long it takes.',
      },
      {
        question: 'Can you finish work before Durga Puja when we have guests?',
        answer:
          'We plan backwards from your date. A project that is signed off with enough lead time is delivered within 45 days of design sign-off. Because lanes can be crowded in the Puja weeks, we suggest the heavy work and deliveries finish before the festival period begins.',
      },
      {
        question:
          'Is it practical to modernise a small old flat of around 600 sq ft?',
        answer:
          'Yes, small flats benefit most from planned storage. A free consultation and site measurement give us room sizes, and the 3D visualisation shows how a fold-away desk, loft or built-in wardrobe will sit. The itemised estimate then lets you drop or add items to fit your budget.',
      },
    ],
    geo: { lat: 22.603, lng: 88.364 },
    pin: ['700003'],
  },
  {
    slug: 'girish-park',
    name: 'Girish Park',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Girish Park is the crossing where Chittaranjan Avenue meets Mahatma Gandhi Road in the north of the city. A Metro station, wholesale shops and old residential lanes meet here, so homes sit above and behind busy trade.',
    housingStock:
      'The housing is a patchwork of old buildings with shops or small workshops on the ground floor and family flats above. Some are old, with thick walls and timber-beam floors; others are four- or five-storey blocks put up in later decades of the twentieth century. Many households have been here for generations, and several flats are close to offices or warehouses, so noise and dust shape how people use their rooms.',
    homes: [
      {
        type: 'Flat above a shop',
        size: '500–900 sq ft (1–2 BHK)',
        note: 'Residents ask for sound-reducing windows, a kitchen that keeps out cooking smells and fitted storage that suits narrow rooms.',
      },
      {
        type: 'Older family house floor',
        size: '800–1,400 sq ft (2–3 BHK)',
        note: 'Owners want a clean refit of kitchen and bathrooms with stronger wiring, while keeping the thick walls and old windows.',
      },
      {
        type: 'Later apartment block flat',
        size: '600–1,000 sq ft (2 BHK)',
        note: 'These buyers ask for a tidy modern interior, usually with a dining nook and wardrobes in both bedrooms.',
      },
    ],
    briefs: [
      'Replace a cramped kitchen with an L-shaped modular layout and a strong exhaust, since flats in dense buildings have little cross-ventilation.',
      'Add acoustic-minded window fittings and thicker curtains to a front bedroom that faces the main road.',
      'Convert a dark middle room into a study with built-in shelving and a wall-mounted desk.',
      'Rewire an old flat to carry modern loads for air-conditioners and a modular kitchen, then conceal the lines in new false-ceiling channels.',
    ],
    access:
      'This is a busy commercial junction, so deliveries often need early-morning or late-evening slots when traffic and loading restrictions ease. Buildings mix lifts and walk-ups, and ground-floor shops can block the entrance for part of the day. We check stair width and the hand-carry distance at the site measurement.',
    style:
      'Practical, easy-clean interiors work well when dust and street noise are daily facts. Light laminates, closed storage and washable surfaces keep rooms calm, and a few darker accents add warmth without crowding small rooms.',
    landmarks: ['Girish Park Metro Station', 'Chittaranjan Avenue'],
    nearby: [
      'hatibagan',
      'jorasanko',
      'sovabazar',
      'burrabazar',
      'college-street',
    ],
    faqs: [
      {
        question:
          'How do you deal with noise and dust in a flat above a busy road?',
        answer:
          'We choose finishes and fittings with this in mind: closed cabinets, washable surfaces and window treatments that cut sound where the frame allows. We also suggest sealing gaps and keeping the kitchen exhaust strong. These steps reduce the effect, though they cannot remove street noise.',
      },
      {
        question:
          'Is it possible to renovate a flat with a shop on the ground floor?',
        answer:
          'Yes. Our team takes care to keep the shared stair clean and avoids blocking shop entrances. We settle working hours with the building and the shopkeepers during the site visit, and we protect shared areas during carrying and cutting work.',
      },
      {
        question:
          'Can wiring in a very old Girish Park flat handle modern appliances?',
        answer:
          'It often needs to be checked. At the site measurement we look at the existing wiring and the meter capacity, and your electrician can confirm whether the load is enough. Where upgrades are needed, we include them in the itemised estimate so you see the cost before work starts.',
      },
    ],
    geo: { lat: 22.594, lng: 88.364 },
  },
  {
    slug: 'hatibagan',
    name: 'Hatibagan',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Hatibagan lies on Bidhan Sarani in north Kolkata, known for its daily market and for the old theatre halls of the Bengali stage. Residential lanes run behind the shopfronts, packed with older flats and houses.',
    housingStock:
      'The area is dominated by old, closely built homes behind a commercial front. Narrow three- and four-storey buildings are common, and many were built when families were larger, so rooms are small and numerous. There are also a few later apartment blocks. Flats above the market side get strong daytime activity, while interior lanes are quieter, so the right renovation depends on which side of the road you live.',
    homes: [
      {
        type: 'Older multi-room family flat',
        size: '700–1,200 sq ft (2–3 BHK)',
        note: 'Families often ask us to merge small rooms into a bigger living area and to add a proper kitchen.',
      },
      {
        type: 'Compact flat near the market',
        size: '450–800 sq ft (1–2 BHK)',
        note: 'Owners want multifunctional furniture, plus storage that suits a household of two or three.',
      },
      {
        type: 'Upper floor of an old house',
        size: '800–1,300 sq ft (2–3 BHK)',
        note: 'Residents usually want waterproofing of the roof edge and bathrooms fixed before new interiors go in.',
      },
    ],
    briefs: [
      'Join two small rooms into a larger living space after an engineer clears any wall, and fit a slim wall-mounted storage unit along one side.',
      'Rebuild a bathroom in an old flat with new pipes, waterproofing and tiles, keeping the existing drain position where possible.',
      'Fit a fold-down dining table and bench seating to a small living room.',
      'Place a compact home-office desk and shelves in a bedroom corner for a person who works on a laptop from home.',
    ],
    access:
      'Market traffic and pedestrian crowds can slow vehicles through the day, so early morning is usually best for deliveries. Many buildings are older walk-ups, so large pieces are cut to suit the stair. Parking is limited, and some buildings or lanes may restrict heavy vehicle access, which we check before fixing dates.',
    style:
      'Small, busy rooms respond to light colours, hidden storage and clean horizontal lines. Muted greens and warm greys suit small rooms, and a small statement wall or a mirrored panel can lift an otherwise plain flat.',
    landmarks: ['Star Theatre', 'Hatibagan Market', 'Bidhan Sarani'],
    nearby: ['girish-park', 'shyambazar', 'jorasanko', 'bagbazar'],
    faqs: [
      {
        question:
          'Can small rooms in an old Hatibagan flat be combined into one?',
        answer:
          'Sometimes. Whether a wall is a partition or carries load must be confirmed by a structural engineer before any demolition. Once cleared, we plan the new layout and show it in the 3D visualisation. If a wall cannot go, we propose storage and lighting that make the rooms feel larger.',
      },
      {
        question:
          'How do you deliver furniture in a crowded market area like Hatibagan?',
        answer:
          'We plan early-morning or off-peak arrivals and, where needed, use smaller vehicles from the Tangra workshop. The final stretch is often done on foot. We tell you the expected delivery window so you can warn neighbours and arrange any permission your building needs.',
      },
      {
        question: 'Is a full interior makeover practical for a 500 sq ft flat?',
        answer:
          'Yes, and compact homes often gain the most. Fitted wardrobes, a modular kitchen and a fold-away table use every wall. The 3D visualisation shows how each piece sits, and the itemised estimate lets you phase the work over time.',
      },
    ],
    geo: { lat: 22.597, lng: 88.368 },
  },
  {
    slug: 'jorasanko',
    name: 'Jorasanko',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Jorasanko is the north Kolkata neighbourhood of the Tagore family house, now a museum and part of Rabindra Bharati University. Marble Palace is roughly a kilometre away, and old lanes still hold many heritage buildings.',
    housingStock:
      'This is one of the older parts of the city, with large nineteenth-century mansions beside later brick buildings and a few apartment blocks. Some of the older properties are heritage-minded, and rules on changing their outer appearance may apply. Many buildings are owned jointly by large extended families or by institutions. Interior work is possible, but exterior changes, windows and facades usually need extra care and permission.',
    homes: [
      {
        type: 'Part of a heritage-era mansion',
        size: '900–1,800 sq ft (2–4 BHK)',
        note: 'Owners ask for sensitive refits that add modern kitchens and bathrooms while leaving carved doors, tall ceilings and original floors alone.',
      },
      {
        type: 'Early-twentieth-century brick flat',
        size: '650–1,100 sq ft (2–3 BHK)',
        note: 'Residents want new storage and a safe electrical upgrade in rooms with thick walls and small windows.',
      },
      {
        type: 'Newer apartment on an old plot',
        size: '800–1,300 sq ft (2–3 BHK)',
        note: 'Buyers want a clean, modern interior that still respects the older neighbourhood around it.',
      },
    ],
    briefs: [
      'Add a modern kitchen and bathrooms to part of an old mansion without altering the original main hall or the carved wooden doors.',
      'Install new electrical conduits and an updated distribution board in a thick-walled flat, hiding them in a false ceiling rather than chasing the old plaster.',
      'Create display shelving for books, a harmonium or inherited artwork in a high-ceilinged room, with soft downlighting.',
      'Refit a narrow older bedroom with a slim wardrobe and a study bench along the window wall.',
    ],
    access:
      'Lanes around the Tagore house are narrow and busy with visitors and traffic, so large deliveries are timed for quiet hours. Heritage-minded properties may have restrictions on drilling, external fittings or facade changes, so please check with your family, society or relevant authority. We carry out the work indoors and treat original features with care.',
    style:
      'Timber tones, warm whites, simple cabinets and soft lighting suit the building. Rather than imitating old ornament, modest modern pieces let original doors, floors and mouldings remain the main feature.',
    landmarks: [
      'Jorasanko Thakur Bari',
      'Marble Palace',
      'Rabindra Bharati University',
    ],
    nearby: [
      'girish-park',
      'hatibagan',
      'sovabazar',
      'burrabazar',
      'college-street',
    ],
    faqs: [
      {
        question: 'Do heritage rules limit interior work in a Jorasanko house?',
        answer:
          'Rules differ between properties, and you should check with your family, society and the relevant heritage body if your building is listed. Our interior work stays inside, mainly fittings, joinery, wiring and bathrooms. We avoid cutting original features, and we tell you at the site visit if something needs permission.',
      },
      {
        question:
          'Can modern wiring and air-conditioning be added to a thick-walled old house?',
        answer:
          'Often yes, with planning. We look for routes through false ceilings, skirting channels or existing shafts rather than breaking old plaster. Drain lines and outdoor unit placement need approval from your family or society. An electrician confirms the load, and we include the work in the itemised estimate.',
      },
      {
        question: 'Do you work in shared family mansions with several owners?',
        answer:
          'We take up projects for a clearly defined section of a shared building. Before work starts, we ask that all owners agree on scope and working hours in writing. This avoids disputes later. The estimate and 3D visualisation follow the site measurement.',
      },
    ],
    geo: { lat: 22.583, lng: 88.362 },
  },
  {
    slug: 'cossipore',
    name: 'Cossipore',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Cossipore lies on the Hooghly in north Kolkata, north of Bagbazar. It is known for the Cossipore Garden House, where Sri Ramakrishna spent his last months, and for an industrial past along the riverfront.',
    housingStock:
      'Cossipore combines old family houses in lanes off Cossipore Road with small apartment buildings and a few larger blocks near the main road. Flat riverside ground means some lanes may hold water in heavy monsoon rain. Homes are often altered bit by bit as families grow.',
    homes: [
      {
        type: 'Independent family house',
        size: '900–1,800 sq ft (2–4 BHK)',
        note: 'Owners often renovate one floor at a time, asking for a new kitchen, repaired bathrooms and wardrobes in each room.',
      },
      {
        type: 'Small apartment block flat',
        size: '600–1,000 sq ft (2 BHK)',
        note: 'Residents want efficient storage, a modular kitchen and a tidy living-dining area.',
      },
      {
        type: 'Older ground-floor home',
        size: '600–1,100 sq ft (2–3 BHK)',
        note: 'These households ask for raised wooden or tile finishes and moisture-resistant joinery because of the lower level.',
      },
    ],
    briefs: [
      'Refit a ground-floor kitchen with waterproof carcasses and plinth heights raised above the floor to protect cabinets during monsoon water.',
      'Replace old, cracked tiles in a family house with fresh flooring and add a fitted shoe and umbrella unit near the entrance.',
      'Divide a long hall into a sitting zone and a study corner with a slatted partition and fitted shelves.',
      'Add built-in wardrobes and a dressing alcove to each bedroom of a floor being passed to a married child.',
    ],
    access:
      'Cossipore Road is busy with traffic, and lanes off it can be narrow, so we check the nearest standing point for a delivery van. In the rains, some low-lying lanes may hold water, so we avoid scheduling heavy delivery then. Older houses may have steep stairs, which limits one-piece wardrobe sizes.',
    style:
      'Practical and durable interiors suit a flood-aware, family-oriented area. Moisture-resistant materials, tiled surfaces at low levels and sturdy hardware matter most, and soft earthy colours keep the rooms warm without showing wear.',
    landmarks: ['Cossipore Udyanbati (Garden House)', 'Cossipore Ghat'],
    nearby: ['bagbazar', 'paikpara', 'sinthee', 'shyambazar', 'baranagar'],
    faqs: [
      {
        question:
          'Does monsoon waterlogging affect how you plan ground-floor interiors in Cossipore?',
        answer:
          'Yes. If your lane has collected water before, tell us at the first visit. We then use moisture-resistant boards and raised plinths, and keep wooden panels off the floor. We also advise tiling at lower levels. No finish is waterproof forever, so addressing drainage helps too.',
      },
      {
        question:
          'Do you take on a house where one floor is renovated at a time?',
        answer:
          'Yes. Phasing is common in family homes. We prepare an itemised estimate for the floor you start with, and a plan for later floors so styles match. Each phase has its own delivery schedule after sign-off, which keeps the family living comfortably in the rest of the house.',
      },
      {
        question: 'How do you reach the lanes off Cossipore Road?',
        answer:
          'The site visit tells us whether our delivery vehicle can enter the lane or must stop on the main road. Where it stops, panels are carried in by hand. We also check stair width and lift availability, so each item is made in a size that can actually reach your door.',
      },
    ],
    geo: { lat: 22.618, lng: 88.377 },
  },
  {
    slug: 'paikpara',
    name: 'Paikpara',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Paikpara is a mainly residential part of north Kolkata, associated with the Paikpara Raj family and its old estate. Its lanes hold established houses, temples and small apartment buildings between Belgachia and Cossipore.',
    housingStock:
      'Paikpara has a long-settled feel: old independent houses on modest plots stand beside blocks of flats built over the last few decades. Some families have held their houses for generations, and older plots have often been extended or built over. Because many buildings were extended room by room, wiring, drainage and levels can be uneven, so a survey is worth doing before design work begins.',
    homes: [
      {
        type: 'Extended family house',
        size: '1,000–2,000 sq ft (3–4 BHK)',
        note: 'Owners ask for tidy modern kitchens and bathrooms, a more open main room and clean storage in bedrooms.',
      },
      {
        type: 'Apartment block flat',
        size: '700–1,100 sq ft (2–3 BHK)',
        note: 'Residents want a lighter, brighter feel with modular wardrobes, a TV unit and a small study corner.',
      },
      {
        type: 'Older small house',
        size: '600–1,000 sq ft (2 BHK)',
        note: 'Owners often want a fresh start inside: new flooring, wiring, kitchen and bathroom.',
      },
    ],
    briefs: [
      'Straighten an extended house with uneven floor levels by levelling the new flooring and fitting cabinetry that follows true lines.',
      'Create a calm main bedroom with a wardrobe wall, bedside storage and a small seating corner.',
      'Replace a dated kitchen with a modular layout including a tall pantry and a chimney ducted outdoors.',
      'Give a family room a wall-mounted TV unit, a bookshelf and space for a pooja cabinet.',
    ],
    access:
      'Streets are generally quieter than in the trading quarters, but many lanes are still narrow, and parked cars can reduce space for a van. Older houses might lack a lift, and blocks of flats often have their own rules about working hours and delivery. We confirm these at the site visit and share a clear schedule.',
    style:
      'A settled, family-focused area suits relaxed interiors: soft neutrals, warm timber finishes and simple storage with slim handles. Natural light from windows and open balconies can be preserved by choosing light curtains and low-profile furniture.',
    landmarks: ['Raja Manindra Road'],
    nearby: ['belgachia', 'cossipore', 'tala', 'shyambazar', 'sinthee'],
    faqs: [
      {
        question:
          'Is a survey needed before renovating an extended old house in Paikpara?',
        answer:
          'We recommend it. At the site measurement we check floor levels, wiring, drains and damp, since additions made over years rarely line up. We record these in the plan so cabinets, flooring and fittings are made to real dimensions, which prevents gaps and rework at installation.',
      },
      {
        question: 'Can you modernise one bedroom or only the whole home?',
        answer:
          'Either. A single bedroom, kitchen or bathroom can be taken as a project. Larger turnkey plans cost more but give a matching look throughout. After the free consultation and site measurement, you receive an itemised estimate, so you can decide the scope room by room.',
      },
      {
        question: 'Do apartment buildings here restrict interior work hours?',
        answer:
          'Many do, though rules vary by building. Typical limits cover noisy work times, lift use and material storage. Please check with your association before we start. We then plan our schedule around those rules, and our delivery team follows the building’s entry and parking arrangements.',
      },
    ],
  },
  {
    slug: 'belgachia',
    name: 'Belgachia',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Belgachia lies in the north of the city beside the Metro station of the same name. It is known for the Pareshnath Jain Temple and for R.G. Kar Medical College, and mixes old villas with dense apartment buildings.',
    housingStock:
      'The Metro line runs through this area, so nearby homes range from older garden houses with deep compounds to tightly packed blocks near the station. Some of the early twentieth-century villas have been divided among heirs or replaced by apartment buildings. With a large hospital close by, some flats are likely to be let to medical staff and students, so durability matters.',
    homes: [
      {
        type: 'Divided old villa',
        size: '1,000–1,800 sq ft (2–4 BHK)',
        note: 'Owners ask us to modernise one share with a new kitchen and bathrooms and to keep verandas and tall windows.',
      },
      {
        type: 'Apartment near the Metro',
        size: '650–1,000 sq ft (2 BHK)',
        note: 'Owners want durable, low-maintenance interiors for themselves or for tenants, with practical storage.',
      },
      {
        type: 'Compact rented flat',
        size: '350–600 sq ft (1 BHK)',
        note: 'Landlords and young professionals ask for compact wardrobes, a kitchenette and a fold-away work desk.',
      },
    ],
    briefs: [
      'Refit a one-bedroom flat for a tenant with a tough laminate kitchen, a sturdy wardrobe and washable wall finishes.',
      'Fit a study corner for a doctor or student, with a wall desk, bookshelf and good task lighting.',
      'Modernise a veranda-facing villa share with new bathroom fittings and a kitchen while keeping the original tall windows.',
      'Create a clean, shared living room for two working adults with a sofa, TV unit and a fold-flat dining table.',
    ],
    access:
      'Belgachia Road and the roads near the Metro station can be busy with ambulances and visitors for the hospital, so we choose delivery times to avoid peak traffic. Blocks near the station are close to each other and may have little standing room. We check lift size and parking before fixing an installation date.',
    style:
      'Durable, light and easy to clean describes what suits many homes here. Neutral cabinets, scratch-resistant surfaces and plenty of closed storage keep rooms tidy for busy residents, while a single warm wood panel or a bright cushion adds a softer note.',
    landmarks: [
      'Belgachia Metro Station',
      'Pareshnath Jain Temple',
      'R.G. Kar Medical College and Hospital',
    ],
    nearby: ['paikpara', 'shyambazar', 'tala', 'dum-dum', 'maniktala'],
    faqs: [
      {
        question:
          'Can you design a low-maintenance interior for a flat I plan to rent out?',
        answer:
          'Yes. We choose finishes that tolerate daily use, such as laminate fronts, scratch-resistant counters and washable paint. Storage is built in, so tenants need less loose furniture. The itemised estimate lets you pick which pieces to include and which to leave for the tenant to bring.',
      },
      {
        question:
          'How do you handle delivery near a Metro station and hospital?',
        answer:
          'Roads here can be busy, so we choose quieter periods and brief the driver on the entry route. Smaller vehicles from the Tangra workshop help in tight stretches. We confirm lift size, parking and building timings during the site visit so there are no surprises on the day.',
      },
      {
        question:
          'Can an old villa share be modernised without losing its character?',
        answer:
          'Yes. Tall windows, veranda doors and sound floors can stay while the kitchen, bathrooms and wardrobes are renewed. Colour and timber are matched to the old structure. Any structural or facade change needs an engineer and the agreement of all co-owners.',
      },
    ],
    geo: { lat: 22.605, lng: 88.382 },
    pin: ['700037'],
  },
  {
    slug: 'tala',
    name: 'Tala',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Tala is a north Kolkata locality named for the Tala Tank, the city’s large water reservoir, and for the bridge nearby. Its streets are a mix of old houses, workshops and mid-rise flats.',
    housingStock:
      'Tala is a working, lived-in neighbourhood. Old brick homes, some of them in shared family ownership, stand next to small workshops and newer apartment buildings of four to six floors. Buildings tend to stand close together. Because many families are long-settled, renovations are usually practical updates rather than complete rebuilds.',
    homes: [
      {
        type: 'Older independent house',
        size: '800–1,500 sq ft (2–3 BHK)',
        note: 'Owners ask for a refreshed kitchen and bathroom, safer wiring and storage that replaces loose cupboards.',
      },
      {
        type: 'Mid-rise apartment',
        size: '650–1,100 sq ft (2–3 BHK)',
        note: 'Residents want tidy modular interiors, with a TV wall and wardrobes designed to fit awkward corners.',
      },
      {
        type: 'Flat near small workshops',
        size: '500–850 sq ft (1–2 BHK)',
        note: 'Households ask for dust-resistant, closed storage and windows that keep outdoor noise down.',
      },
    ],
    briefs: [
      'Replace loose steel almirahs in an old house with floor-to-ceiling wardrobes that make the best use of narrow bedrooms.',
      'Add a modular kitchen with a deep pull-out pantry and easy-clean backsplash in a flat with limited counter space.',
      'Fit a TV wall with concealed cabling and a shelf for the family’s books and keepsakes.',
      'Rework a small bathroom with a new layout, waterproofing and a compact vanity.',
    ],
    access:
      'Roads around the Tank are generally easier than the lanes behind them, which may be tight for larger vehicles. Many mid-rise blocks have a lift, though sizes vary, so we measure it at the site visit. Societies may restrict work hours, and we plan around their rules.',
    style:
      'Clean, practical interiors in light tones suit the area. Closed storage, matte surfaces and simple handles stay easy to keep tidy, and a pop of colour in curtains or one accent wall gives character without adding clutter.',
    landmarks: ['Tala Tank', 'Tala Bridge'],
    nearby: ['paikpara', 'belgachia', 'shyambazar', 'sinthee', 'chitpur'],
    faqs: [
      {
        question: 'Can you replace old loose cupboards with built-in storage?',
        answer:
          'Yes. We measure wall heights, corners and uneven floors on site, then design wardrobes that fit them exactly. Moisture-resistant boards are available where walls have a damp history. The 3D visualisation shows the layout before factory work begins.',
      },
      {
        question:
          'How long does a full flat interior take after the design is approved?',
        answer:
          'We deliver within 45 days of design sign-off. That timeframe covers manufacture at our Tangra workshop and installation, but the first steps of consultation, measurement, estimate and 3D design come before it. Building rules on working hours may affect the exact schedule.',
      },
      {
        question:
          'Do you handle waterproofing and plumbing in old Tala bathrooms?',
        answer:
          'Bathroom work is part of a full renovation, and the itemised estimate lists it clearly. We check old pipes and wall damp during the measurement. The right waterproofing method depends on what is found, and we explain the options before you approve the design.',
      },
    ],
  },
  {
    slug: 'chitpur',
    name: 'Chitpur',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Chitpur is one of the oldest quarters of north Kolkata, centred on Chitpur Road (Rabindra Sarani). It is known for its jatra theatre troupes, the Chitpur railway terminal and a busy mix of homes, workshops and markets.',
    housingStock:
      'Chitpur is commercial and residential at once. Old buildings of two to four storeys line the main road, with shops and workshops below and families above. Behind them are lanes of older houses and a few apartment blocks. Many buildings are old and heavily used, so wiring, plumbing and stair condition are the first things to inspect. The railway and the canal shape where roads and boundaries fall.',
    homes: [
      {
        type: 'Flat above a shop or workshop',
        size: '500–900 sq ft (1–2 BHK)',
        note: 'Households want closed storage, a cleaner kitchen and a door and window arrangement that keeps dust out.',
      },
      {
        type: 'Old lane house floor',
        size: '700–1,300 sq ft (2–3 BHK)',
        note: 'Owners ask for dependable wiring, repaired bathrooms and wardrobes that make use of narrow rooms.',
      },
      {
        type: 'Small newer apartment',
        size: '600–950 sq ft (2 BHK)',
        note: 'Buyers ask for a full turnkey package with modular kitchen and wardrobes in each bedroom.',
      },
    ],
    briefs: [
      'Replace a smoke-stained kitchen with a modular unit that has a chimney, closed upper cabinets and an easy-wipe tall unit.',
      'Fit hardwearing wardrobes in a family flat shared by three generations, with deep drawers for bedding and festive clothes.',
      'Add a sealed storage wall for costumes, instruments or stock in a home that doubles as a small workspace.',
      'Rework a bathroom that serves a large household, with a drain-friendly layout and waterproofing before new tiles.',
    ],
    access:
      'Chitpur Road is crowded for much of the day and heavy vehicles may be restricted, so we usually deliver early or late. Lanes behind it are tight, and shopfronts may block the entrance during trading hours. Stairs are often narrow, so wardrobes are made in sections. The site visit settles each of these.',
    style:
      'Rooms in this area work hard, so tough finishes help: laminates, easy-wipe paints and strong hardware. A sensible palette of light walls with a darker lower band hides marks, and a few brass or terracotta accents link the home to the older neighbourhood.',
    landmarks: ['Chitpur Road (Rabindra Sarani)', 'Chitpur Railway Terminal'],
    nearby: ['sovabazar', 'bagbazar', 'tala', 'burrabazar', 'girish-park'],
    faqs: [
      {
        question:
          'Can a flat over a workshop be renovated without constant dust?',
        answer:
          'Yes, with extra care. We plan closed storage, sealed joints and a kitchen exhaust to cope with dust and smell. Working hours are agreed with the ground-floor occupant so our crew does not clash with their trade. We check for vibration or noise at the site visit.',
      },
      {
        question:
          'Can you build storage for non-household items, such as stage costumes or stock?',
        answer:
          'We can design closed cabinets, shelves and drawers sized to what you need to keep, from garments to equipment. Please share dimensions or a list at the first consultation. Heavy loads may need stronger hardware, which the itemised estimate will show so you can compare options.',
      },
      {
        question:
          'What if lane access is too tight for a delivery van near my house?',
        answer:
          'We note lane width and the nearest stopping point at the site measurement. If a van cannot enter, panels are unloaded there and carried in by hand. Pieces are cut to suit stair widths, so the work stays on schedule.',
      },
    ],
  },
  {
    slug: 'dunlop',
    name: 'Dunlop',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Dunlop is a busy crossing on BT Road in the far north of the city, beside Baranagar and not far from Dakshineswar. It serves a wide belt of suburban homes, roadside shops and industrial sites.',
    housingStock:
      'The housing near Dunlop is more suburban than in old north Kolkata. Independent two- and three-storey houses on small plots sit among mid-rise apartment blocks of recent decades. Plots can be larger than in the older core, so some houses have a small yard or terrace. Ground-level damp and monsoon drainage are worth checking on any older plot.',
    homes: [
      {
        type: 'Independent house',
        size: '1,000–2,000 sq ft (2–4 BHK)',
        note: 'Owners usually renovate by floor, with new kitchens, wardrobes and bathroom updates for a growing family.',
      },
      {
        type: 'Mid-rise apartment',
        size: '750–1,200 sq ft (2–3 BHK)',
        note: 'Buyers ask for complete modular interiors, with a dining area and wardrobes in each bedroom.',
      },
      {
        type: 'Newly built floor in a small block',
        size: '650–1,000 sq ft (2 BHK)',
        note: 'First-time owners want cost-aware interiors, done in stages, starting with the kitchen and main bedroom.',
      },
    ],
    briefs: [
      'Design a staged interior for a new floor, starting with kitchen and master wardrobe now and adding living-room storage later.',
      'Add a terrace-adjacent utility and wash area to a house, with tiled flooring, hanging space and drainage planned from the start.',
      'Fit a bedroom with a wardrobe wall, a bed with storage and a reading desk by the window.',
      'Make a combined living-dining room in an apartment with a TV unit, crockery cabinet and extendable table.',
    ],
    access:
      'BT Road carries heavy traffic through the day, so delivery slots are better on quieter hours. Many houses are on side roads where a van can usually enter, though parked cars can block it. Apartment societies may limit working hours, and we confirm lift access and parking before fixing an installation date.',
    style:
      'Practical family interiors suit this area: warm neutral cabinets, simple lines and well-planned storage. Space is usually less tight than in the older north, so a proper dining zone, a wardrobe in every bedroom and a small prayer corner are easy to fit.',
    landmarks: ['Dunlop Bridge', 'BT Road'],
    nearby: ['baranagar', 'sinthee', 'belgharia', 'cossipore'],
    faqs: [
      {
        question:
          'Can interiors be done in stages if we cannot afford everything at once?',
        answer:
          'Yes. The itemised estimate is broken down by room, so the kitchen and main bedroom can go first and the rest follow later. One design and one 3D visualisation keep every phase matching, and each phase is delivered within 45 days of its design sign-off.',
      },
      {
        question:
          'What should I check before renovating a ground-floor house near BT Road?',
        answer:
          'Look at drainage, past water marks on walls and the condition of the floor level. We assess these at the site measurement and suggest moisture-resistant boards and raised plinths where needed. Roof leaks and drainage repairs should be fixed before any new finishes go on.',
      },
      {
        question:
          'Do you serve houses on small side roads away from the main road?',
        answer:
          'Yes. Side roads vary, so we note width, parking and gates at the site visit. If our van cannot reach your door, panels go in by hand from the nearest stop. Tell us early about low overhead wires.',
      },
    ],
  },
  {
    slug: 'patipukur',
    name: 'Patipukur',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Patipukur sits at the Lake Town end of VIP Road on the north-eastern side of Kolkata, roughly a few kilometres from the airport. It is a residential area of apartment blocks, housing estates and roadside shops.',
    housingStock:
      'Unlike the old north, Patipukur grew mostly in the later decades of the twentieth century. It has housing estates, cooperative apartment blocks of four to five floors, and newer mid-rise buildings, often with a lift and a parking area. Flat layouts are usually regular, with balconies and better ventilation. Many flats here have not been fully redone, so interior work is often a first complete fit-out or a refresh of original fixtures.',
    homes: [
      {
        type: 'Cooperative-estate flat',
        size: '700–1,100 sq ft (2–3 BHK)',
        note: 'Owners ask us to refresh kitchens and bathrooms and fit wardrobes in flats that still have their original fixtures.',
      },
      {
        type: 'Newer mid-rise apartment',
        size: '900–1,500 sq ft (2–3 BHK)',
        note: 'Buyers want a full turnkey interior with a modular kitchen, a TV unit and a balcony seating corner.',
      },
      {
        type: 'Compact flat for a working couple',
        size: '550–850 sq ft (1–2 BHK)',
        note: 'These households ask for clever storage and a small work area, finished quickly.',
      },
    ],
    briefs: [
      'Update a decades-old estate flat with a new modular kitchen, bathroom fittings and fresh wardrobes while leaving the original layout intact.',
      'Turn a balcony into a small seating and plant corner with weatherproof flooring and a slim storage bench, subject to society rules.',
      'Plan a flat for a couple with frequent travel, with closed storage, simple finishes and a work desk.',
      'Fit a wall-length wardrobe and a TV unit in a bedroom that doubles as a sitting room.',
    ],
    access:
      'Apartment blocks typically have lifts and parking, but sizes and rules vary, so we check them at the site visit. Many societies set working hours and ask for a deposit or permission before work starts. VIP Road traffic can slow deliveries at peak times, so we plan around it.',
    style:
      'Regular layouts and good daylight allow a contemporary, light look: pale cabinets, wood-tone accents and clean lines. Planned lighting and a clear colour scheme matter more than ornament in these tidy, mid-sized flats.',
    landmarks: ['VIP Road'],
    nearby: ['lake-town', 'vip-road', 'dum-dum', 'baguiati', 'kestopur'],
    faqs: [
      {
        question:
          'Do apartment societies near VIP Road require permission for interior work?',
        answer:
          'Many do. Typical requirements include prior notice, set working hours, a deposit and restrictions on debris and lift use. Rules vary by building, so please ask your association for their current policy. We share your approved timeline and follow the society’s conditions throughout.',
      },
      {
        question:
          'Can an older cooperative flat be refreshed without a complete rebuild?',
        answer:
          'Yes. Many owners update only the kitchen, bathrooms and storage. We inspect plumbing and wiring at the site measurement and flag what is worth replacing now. The itemised estimate then lets you separate essential repairs from optional upgrades.',
      },
      {
        question: 'How do you plan work around busy VIP Road traffic?',
        answer:
          'We avoid peak hours for deliveries and share a clear schedule with your security staff and neighbours. Because the joinery is built in our workshop beforehand, installation days are short. Timing depends on the building’s entry system and lift availability.',
      },
    ],
  },
];
