import type { NeighbourhoodData } from '../types';

/** South Kolkata, extra batch: the port belt, the Behala side and the far south edge. */
export const X_SOUTH_1_NEIGHBOURHOODS: NeighbourhoodData[] = [
  {
    slug: 'chetla',
    name: 'Chetla',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      "Tolly's Nullah, the old canal also known as Adi Ganga, runs through Chetla, a closely built part of south-west Kolkata between Alipore and Kalighat. Chetla Hat and its crowded lanes shape daily life here.",
    housingStock:
      'Because the canal has long drawn settlement to its banks, much of Chetla is made of old, tightly packed buildings: family houses divided among relatives, small blocks of flats added over the decades, and a few newer apartment buildings on cleared plots. Many homes have been extended upward floor by floor. Ownership is often shared inside a family, so a renovation can involve agreement between several households before work begins.',
    homes: [
      {
        type: 'Shared family house floor',
        size: '600–1,100 sq ft (2–3 BHK)',
        note: 'Families usually ask for a reorganised kitchen, better bathroom drainage and storage that suits several generations under one roof.',
      },
      {
        type: 'Small older apartment',
        size: '550–950 sq ft (1–2 BHK)',
        note: 'Owners want compact modular wardrobes and a kitchen that works in a tight footprint without losing daylight.',
      },
      {
        type: 'Newer apartment on a cleared plot',
        size: '850–1,400 sq ft (2–3 BHK)',
        note: 'Owners of these flats often start from a bare or basic fit-out and ask us to plan the kitchen, wardrobes and lighting together.',
      },
    ],
    briefs: [
      'Rebuild a ground-floor kitchen and bathroom with raised, properly waterproofed work, because low floors near the canal need extra protection against damp.',
      'Split a long, narrow room in a family house into a sleeping area and a study corner using full-height storage.',
      'Replace a cramped, windowless kitchen with a compact modular layout and a chimney that vents outside.',
      'Add a pooja unit and a shoe cabinet to the entrance of a small flat that opens straight into the living room.',
    ],
    access:
      'Many lanes near the market are too tight for a full-size truck, so we expect to unload at the nearest open point and carry panels in. Old buildings here often have steep stairs and no lift. Ask your neighbours and society about working hours and parking before dates are fixed; we confirm the route at the site visit.',
    style:
      'Rooms here are small and often short on daylight, so pale walls, light laminates and mirrored or glass-fronted units help. Built-in storage that uses the full wall height is more useful than free-standing furniture.',
    landmarks: ['Chetla Hat', "Tolly's Nullah"],
    nearby: ['kalighat', 'alipore', 'new-alipore', 'bhowanipore'],
    faqs: [
      {
        question: 'What does damp mean for a Chetla flat near the canal?',
        answer:
          'Low ground near the canal means ground-floor walls can hold moisture, especially after heavy rain. At the free site measurement we check for damp patches and old leakage, then plan waterproofing and moisture-resistant boards before cabinets or paint go on. Where the problem comes from outside the flat, we tell you so.',
      },
      {
        question:
          'Can furniture be delivered if my lane is too narrow for a truck?',
        answer:
          'Usually yes. Our Tangra workshop prepares units in panels, so smaller vehicles can bring them and carry them in by hand. We note stairs, turns and lift availability at the site visit, and plan the delivery slot around market hours so the lane is not blocked.',
      },
      {
        question:
          'My house is shared between brothers. How do we handle the renovation?',
        answer:
          'Many Chetla houses are held jointly. We work on the floor or portion you own and give an itemised estimate for that part only. Structural changes or shared staircases and walls need agreement among all owners, so settle that first. Once the design is signed off, delivery is planned within 45 days.',
      },
    ],
    geo: { lat: 22.527, lng: 88.343 },
  },
  {
    slug: 'kidderpore',
    name: 'Kidderpore',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      "Kidderpore, also spelt Khidirpur, is the old dockside district on the Hooghly's eastern bank, south-west of Alipore. Its name is usually traced to the shipbuilder James Kyd, and the Kolkata port still shapes its streets.",
    housingStock:
      'Housing has grown in layers around the docks. You can expect older houses, small shopfronts with homes above, older blocks of flats and a few newer buildings, though the mix changes from lane to lane. Many families stay in the same property for years, and floor space is often modest, so renovations tend to be careful refits.',
    homes: [
      {
        type: 'Old courtyard house portion',
        size: '700–1,200 sq ft (2–3 BHK)',
        note: 'Owners ask for modern kitchens, new bathroom plumbing and storage while the original walls and layout stay in place.',
      },
      {
        type: 'Shop-house flat',
        size: '500–900 sq ft (1–2 BHK)',
        note: 'Families living above a shop want a separate, quiet bedroom zone and good ventilation inside a deep, narrow plan.',
      },
      {
        type: 'Older apartment block flat',
        size: '650–1,100 sq ft (2–3 BHK)',
        note: 'Worn wardrobes, a tired kitchen and a missing dining corner are the usual reasons to start.',
      },
    ],
    briefs: [
      'Refit a kitchen in an old house with a chimney and modular cabinets, keeping the existing gas and water points where possible.',
      'Create a guest room for visiting relatives by partitioning one large room with a panel and wardrobe wall.',
      'Rework a deep, narrow flat so light from the one street-facing window reaches the inner rooms.',
      'Fit moisture-resistant bathroom vanities and fresh waterproofing in a building near the river, where air carries more humidity.',
    ],
    access:
      'Truck movement around the port can be heavy, and some roads have restrictions for large vehicles at certain hours. Lanes inside the neighbourhood are often narrow. Older buildings may have no lift. We look at the route and the stairs during the site measurement and plan delivery for quieter times of day.',
    style:
      'Practical interiors suit the area: durable surfaces, easy-to-clean finishes and storage that hides clutter. Warm, neutral colours work well in rooms with limited daylight, and light-coloured laminates keep smaller rooms from feeling heavy.',
    landmarks: ['Kidderpore Dock'],
    nearby: ['garden-reach', 'mominpur', 'alipore', 'new-alipore'],
    faqs: [
      {
        question:
          'Does the nearness to the river and docks affect the materials you use?',
        answer:
          'Air near the river is often more humid, so we recommend moisture-resistant boards, good edge sealing and proper ventilation in kitchens and bathrooms. Hardware is chosen to handle damp. We confirm what suits your flat at the site measurement, as conditions differ from building to building.',
      },
      {
        question: 'Can you renovate a flat above a shop?',
        answer:
          'Yes. These flats are often long and narrow, so we focus on bringing light inward and separating quiet rooms from the street. Please check access rules with the building and shop owner, since materials may have to come through a shared entrance. We confirm this at the free site visit.',
      },
      {
        question: 'How do you manage deliveries when port traffic is heavy?',
        answer:
          "We plan around the area's traffic by choosing off-peak hours and using smaller vehicles from our Tangra workshop when roads are restricted. Tell us about any gate or time limits early, so the delivery date within the 45-day schedule is realistic from the start.",
      },
    ],
    geo: { lat: 22.54, lng: 88.325 },
  },
  {
    slug: 'garden-reach',
    name: 'Garden Reach',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      "Along the Hooghly river on the city's south-west edge, Garden Reach is an old industrial and port-side neighbourhood next to Metiabruz. Shipbuilding and engineering have long been part of its identity, and the shipyard sits on the riverfront.",
    housingStock:
      "Housing follows the area's working history. There are some older quarters-style blocks, closely built family houses, small apartment blocks and some newer buildings along the larger roads. Many homes are owned by families who settled generations ago and have extended them as households grew. Rooms are often modest, and renovation tends to focus on making them more practical rather than larger.",
    homes: [
      {
        type: 'Family house with added floors',
        size: '650–1,200 sq ft (2–3 BHK)',
        note: 'A clean kitchen and bathroom update comes first, with wardrobes sized to the existing walls.',
      },
      {
        type: 'Small apartment',
        size: '500–900 sq ft (1–2 BHK)',
        note: 'Storage built to the wall and a kitchen that copes with daily cooking take priority in a flat this size.',
      },
      {
        type: 'Older quarters-style flat',
        size: '450–800 sq ft (1–2 BHK)',
        note: 'Owners often want a full interior refresh, including concealed wiring and moisture-safe flooring.',
      },
    ],
    briefs: [
      'Redo a worn-out kitchen with sturdy modular units and easy-clean surfaces for a household that cooks every day.',
      'Replace old bathroom fittings and re-waterproof the floor in a house with ageing plumbing.',
      'Build a study nook and wardrobe into a bedroom shared by two children.',
      'Fit a TV unit with storage in a small living room, keeping clear room for visitors and festivals.',
    ],
    access:
      'Roads near the river and industrial yards may carry heavy vehicles, and inner lanes are often tight. Some buildings have no lift. Delivery from our Tangra workshop is planned in panels, and the route and carrying distance are checked at the site measurement. Owners of older quarters should check with the owner or housing office before any drilling.',
    style:
      'Hard-wearing finishes suit homes near industrial zones, where dust can settle. Simple joinery, smooth laminates that wipe clean and a restrained colour scheme tend to work better here than detailed decorative panels.',
    landmarks: ['Garden Reach Shipbuilders and Engineers'],
    nearby: ['kidderpore', 'taratala', 'majerhat'],
    faqs: [
      {
        question: 'Do you take up small flats in Garden Reach?',
        answer:
          'Yes. A smaller flat can benefit most from careful planning, since every inch of storage counts. We begin with a free consultation and site measurement, then give an itemised estimate and 3D visualisation. Fitting is then planned for 45 days after you sign off the design.',
      },
      {
        question: 'How do you deal with dust from nearby industry?',
        answer:
          'We choose smooth, easy-to-wipe surfaces, close-fitting shutters and sealed edges, so dust has fewer places to collect. Kitchens and wardrobes are designed for easy cleaning. We cannot change what is outside your window, but good detailing makes daily upkeep much easier.',
      },
      {
        question:
          'My building is an older quarters-style block. Are there rules?',
        answer:
          'Often yes. Some older blocks belong to an organisation or housing body that may limit structural changes or require permission. Check your lease or ownership papers first. Interior work such as cabinets, flooring and painting is generally simpler, and we confirm what is possible at the site visit.',
      },
    ],
    geo: { lat: 22.54, lng: 88.3 },
  },
  {
    slug: 'taratala',
    name: 'Taratala',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Taratala lies on the south-west side of Kolkata, along Taratala Road, between the port belt and Behala. Godowns and workshops sit among residential lanes, and a Purple Line metro station serves the area.',
    housingStock:
      'Residential Taratala is a patchwork. Older family houses sit beside small apartment blocks and newer buildings on redeveloped plots, while stretches along the main road mix homes with godowns and small businesses. Many owners have lived here for years and prefer renovation over moving. Floor areas are modest, and building ages vary widely even within a single street.',
    homes: [
      {
        type: 'Older family house floor',
        size: '700–1,200 sq ft (2–3 BHK)',
        note: 'Owners usually request a new kitchen, refreshed bathrooms and better lighting without changing the structure.',
      },
      {
        type: 'Small apartment block flat',
        size: '600–1,000 sq ft (2 BHK)',
        note: 'These households ask for space-saving wardrobes, a compact dining corner and a tidy kitchen.',
      },
      {
        type: 'Newer redeveloped flat',
        size: '800–1,300 sq ft (2–3 BHK)',
        note: 'A redeveloped flat can need everything at once, so kitchen, wardrobes and a pooja corner are planned as one set.',
      },
    ],
    briefs: [
      'Convert a spare room in an older house into a home office with fitted desk, shelves and a pull-out bed for guests.',
      'Rework a kitchen that opens onto a back balcony, adding a utility space for washing and storage.',
      'Fit a full set of bedroom wardrobes in a 2 BHK where the rooms are small and every wall counts.',
      'Update bathrooms with new waterproofing and concealed fittings in a house where pipes run along the outer walls.',
    ],
    access:
      'Taratala Road carries a lot of goods traffic, so timing matters for deliveries. Side lanes can be narrow, and some blocks have no lift. The nearby metro helps our team and your visitors reach the area, but material still arrives by road. We study the access route and loading point before fixing any delivery date.',
    style:
      'With modest rooms and busy roads outside, a calm interior helps. Soft whites, wood-look laminates and simple handles create a quiet backdrop, while closed storage keeps the visual noise down.',
    landmarks: ['Taratala Road', 'Taratala metro station'],
    nearby: ['garden-reach', 'majerhat', 'behala', 'sakherbazar'],
    faqs: [
      {
        question: 'Will goods traffic on Taratala Road delay my interior work?',
        answer:
          'It can affect delivery timing, so we usually plan drop-offs for quieter periods and check where a vehicle can stop safely. Panels are made in our Tangra workshop, so on-site work is mostly fitting. Share any building timing rules early and we build the schedule around them.',
      },
      {
        question:
          'Can a house with mixed uses nearby still have a peaceful interior?',
        answer:
          'Good detailing helps. We can suggest better window fits, thicker curtains and soft furnishings to reduce street noise inside bedrooms. Interior design cannot remove outside sound completely, but a well-planned layout places sleeping rooms away from the loudest side of the building.',
      },
      {
        question: 'Do you handle buildings of very different ages in Taratala?',
        answer:
          'Yes. Ages vary a lot here, so we check walls, wiring and plumbing at the site measurement before planning. An older house may need repairs first, while a newer flat usually needs a full fit-out. Both receive an itemised estimate and a 3D visualisation before work begins.',
      },
    ],
    geo: { lat: 22.51, lng: 88.312 },
  },
  {
    slug: 'majerhat',
    name: 'Majerhat',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      "Majerhat is a busy crossing on the south-west side of Kolkata, where Diamond Harbour Road crosses Tolly's Nullah on Majerhat Bridge. A railway station and a Purple Line metro station let people change between train, metro and bus here.",
    housingStock:
      'Most homes here are packed close to the main roads and rail lines. Older family houses are common, together with mid-sized apartment blocks and some newer buildings on rebuilt plots. Many flats sit above shops or near the bridge approaches, so building quality and age vary from one lane to the next. Residents usually value being close to transport and prefer to renovate rather than relocate.',
    homes: [
      {
        type: 'Flat above a shopfront',
        size: '550–950 sq ft (1–2 BHK)',
        note: 'Households ask for better ventilation, a tidier kitchen and bedrooms that feel separate from the road.',
      },
      {
        type: 'Older apartment block flat',
        size: '650–1,100 sq ft (2–3 BHK)',
        note: 'New wardrobes, replacement kitchen cabinets and refreshed bathrooms usually top the list.',
      },
      {
        type: 'Newer mid-rise flat',
        size: '850–1,400 sq ft (2–3 BHK)',
        note: 'A full fit-out often centres on a dining area that opens from the living room.',
      },
    ],
    briefs: [
      'Plan a modular kitchen for a flat whose old kitchen has little natural light, with strong task lighting and a proper chimney.',
      'Build a wardrobe wall and a compact work desk for a commuter couple who use the room mainly in the evening.',
      'Fit sound-conscious bedroom interiors, with a headboard wall and heavy curtains, in a flat facing a busy road.',
      'Add storage under the stairs or along a corridor in an older house to free floor space in the rooms.',
    ],
    access:
      'The crossing is usually crowded, and large vehicles may struggle at peak hours. Some buildings stand right on the main road, with limited stopping space. Smaller vehicles and early-morning deliveries often work better. Lifts are not guaranteed in older blocks, so we check the stairs and entry width on the site visit.',
    style:
      'A calm, low-clutter interior helps in a busy junction. Neutral colours, soft light and flat-front cabinets with simple finishes keep the rooms restful. Concealed storage works well to hide the everyday clutter of a household that is often out and about.',
    landmarks: ['Majerhat Bridge', 'Majerhat railway station'],
    nearby: ['mominpur', 'taratala', 'behala', 'sakherbazar'],
    faqs: [
      {
        question: 'How do you handle deliveries at such a busy crossing?',
        answer:
          'We plan around peak traffic by scheduling drop-offs early or at quieter hours and by using smaller vehicles from our Tangra workshop when needed. At the site visit we note the nearest safe stopping point, and we share the delivery window with you in advance.',
      },
      {
        question:
          'Can you reduce road noise inside a flat facing the main road?',
        answer:
          'We can help but not eliminate it. Better window sealing, curtains, upholstered headboards and placing wardrobes on the road-facing wall all soften sound. We usually suggest moving bedrooms toward the quieter side where the layout allows. We discuss options at the free consultation.',
      },
      {
        question:
          'Is a flat near the railway line a problem for modular furniture?',
        answer:
          'Modular furniture is fixed firmly to the wall, so everyday vibration is not a concern for properly fitted units. We check wall condition at the site measurement and choose suitable fixings. Hardware is branded, and the 10-year warranty on modular components and workmanship applies.',
      },
    ],
    geo: { lat: 22.497, lng: 88.317 },
  },
  {
    slug: 'mominpur',
    name: 'Mominpur',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Mominpur is a mixed residential and commercial area in south-west Kolkata, close to Alipore, Kidderpore and Majerhat. Diamond Harbour Road runs close by, and traffic through the area is often heavy.',
    housingStock:
      'Buildings here range from long-standing family houses to mid-sized apartment blocks and newer redevelopments. The area is a mix of people and trades, with shops and small workshops sitting close to homes. Many flats are owner-occupied by families who have stayed for years. Compared with the green estates a short distance away, plots are tighter and streets busier, so interiors do much of the work of making a home comfortable.',
    homes: [
      {
        type: 'Older apartment',
        size: '650–1,100 sq ft (2–3 BHK)',
        note: 'Owners want a refit of the kitchen and bathrooms and modern wardrobes in rooms with fixed layouts.',
      },
      {
        type: 'Family house floor',
        size: '800–1,400 sq ft (2–3 BHK)',
        note: 'Households ask for upgrades floor by floor and storage that suits several generations.',
      },
      {
        type: 'Redeveloped apartment',
        size: '900–1,500 sq ft (2–3 BHK)',
        note: 'A small home office fits alongside an organised kitchen and wardrobes in a complete fit-out.',
      },
    ],
    briefs: [
      'Replace aged kitchen cabinets with moisture-resistant modular units and add a chimney and a proper dish drying area.',
      'Divide a large hall in an older flat into living and dining zones using a low storage unit rather than a wall.',
      'Fit custom wardrobes in two bedrooms for a family that shares one common bathroom.',
      'Refresh the entrance with a shoe rack, a key shelf and a mirror in a flat that opens right into the main room.',
    ],
    access:
      "The junctions around the area are often congested, and some inner lanes are narrow. Parking for work vehicles is limited, and older buildings may have no lift. We plan deliveries in off-peak hours and confirm the carrying route when we measure the flat. Please check your society's rules on work timings.",
    style:
      'Interiors here do best when practical and light. Pale colours, mirrored wardrobe panels and well-placed lighting help rooms that do not get much sun. Keep joinery simple and robust, with handles and finishes that stand up to daily use.',
    landmarks: [],
    nearby: ['kidderpore', 'new-alipore', 'majerhat', 'alipore'],
    faqs: [
      {
        question: 'Do you work on flats that sit above or beside small shops?',
        answer:
          'Yes. We look at ventilation, shared entrances and noise at the site measurement. For work, we agree timings with your building so shop owners and neighbours are not disturbed. The itemised estimate lists each part of the work separately, so you can see what you are paying for.',
      },
      {
        question: 'How do I make a dark flat feel brighter?',
        answer:
          'Light colours, glossy or mirrored fronts on some wardrobes, and layered lighting help most. We place storage so it does not block windows, and the 3D visualisation shows how the flat will look before work begins. These choices are suggestions; you decide what fits your family.',
      },
      {
        question:
          'Can you work during festival periods when the roads are busy?',
        answer:
          'We can, but we plan around them. Pujas and processions can close roads, so deliveries are shifted to avoid those days. Tell us the dates that matter to your household at the first consultation, and we build the 45-day delivery schedule around them.',
      },
    ],
    geo: { lat: 22.521, lng: 88.324 },
  },
  {
    slug: 'sakherbazar',
    name: 'Sakherbazar',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Sakherbazar is part of the Behala side of south-west Kolkata, along Diamond Harbour Road. A market area and a station on the Purple Line metro make it a convenient base for families who want local shops and easy travel.',
    housingStock:
      'Behala has grown over time from older settlements into a dense residential belt, and Sakherbazar follows that pattern. You find family houses that have been extended upward, small and mid-sized apartment blocks and newer buildings on plots once held by single houses. Many owners are long-term residents. Because buildings vary a lot in age, it is worth checking wiring and plumbing before planning new interiors.',
    homes: [
      {
        type: 'Extended family house',
        size: '800–1,500 sq ft (2–3 BHK)',
        note: 'Owners ask for floor-by-floor upgrades, with modern kitchens and wardrobes for different households.',
      },
      {
        type: 'Mid-sized apartment',
        size: '750–1,200 sq ft (2–3 BHK)',
        note: 'A full modular kitchen leads the list, followed by bedroom wardrobes and a place to eat.',
      },
      {
        type: 'Recent apartment-block flat',
        size: '900–1,400 sq ft (2–3 BHK)',
        note: 'A clean, simple style is the usual preference, with all fittings planned in one go.',
      },
    ],
    briefs: [
      'Plan a bright kitchen for a family that cooks twice a day, with a hob, chimney and plenty of drawers for utensils.',
      'Build wardrobes and a study desk for school-age children into a bedroom of modest size.',
      'Add a pooja unit and a display cabinet to a living room in a flat that receives visiting relatives often.',
      'Update old bathrooms with fresh waterproofing, new drains and fittings in a family house that has not been renovated for years.',
    ],
    access:
      'The market and the main road bring crowds, so daytime deliveries can be slow. Inner roads may be narrow, and lifts are not always present in older buildings. We check the entry route at the site visit and plan delivery windows to suit. Societies often ask for permission before drilling, so inform yours early.',
    style:
      'Comfortable, family-focused interiors work well here: warm wood tones, soft whites and storage that holds everyday belongings. Straightforward modular designs with durable, easy-to-wipe finishes are practical for busy households, and open shelves can be kept few so the rooms stay uncluttered.',
    landmarks: ['Sakherbazar metro station'],
    nearby: ['behala', 'majerhat', 'taratala', 'sarsuna', 'thakurpukur'],
    faqs: [
      {
        question: 'Can I visit your workshop from Sakherbazar?',
        answer:
          'Most customers never need to visit, since we measure at your home and share 3D designs. If you would like to see materials, we can arrange a visit to our Tangra workshop. Please contact us first so someone is there to show you around.',
      },
      {
        question: 'Can we renovate one floor of our family house at a time?',
        answer:
          'Yes, this is a common way to renovate a family house. We scope each floor separately, give an itemised estimate for it and schedule work so the rest of the house stays usable. Shared stairs, outer walls and the water tank need agreement among all owners before work begins.',
      },
      {
        question:
          'How do I know if old wiring and plumbing can handle new interiors?',
        answer:
          'We inspect visible wiring, switch points and pipes at the site measurement and tell you what looks worn. Replacement work may need a licensed electrician or plumber, which we can coordinate. It is better to deal with these before cabinets go up than after.',
      },
    ],
    geo: { lat: 22.484, lng: 88.317 },
  },
  {
    slug: 'sarsuna',
    name: 'Sarsuna',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Sarsuna sits in the far south-west of Kolkata, within the Behala area and close to Parnasree and Thakurpukur. Sarsuna College is its best-known institution, and many streets here are lower and less crowded than in the inner city.',
    housingStock:
      'Compared with the older parts of the city, Sarsuna has newer and lower buildings. Independent houses built by owners on small plots are common, along with low-rise apartment buildings of a few storeys. The land was developed more recently, and some pockets may be low-lying. Plots are often larger than in the inner city, so rooms can be more generous.',
    homes: [
      {
        type: 'Independent house',
        size: '1,200–2,200 sq ft (3–4 BHK)',
        note: 'Interiors across several floors are the norm, including kitchens, wardrobes and a pooja room.',
      },
      {
        type: 'Few-storey apartment flat',
        size: '750–1,300 sq ft (2–3 BHK)',
        note: 'Owners usually start with the kitchen, then move on to bedroom storage once the family is settled in.',
      },
      {
        type: 'Duplex-style home',
        size: '1,400–2,400 sq ft (3–4 BHK)',
        note: 'Families want a staircase unit, storage across both levels and a family lounge.',
      },
    ],
    briefs: [
      'Design a full interior for a new two-storey house, with a kitchen on the ground floor and bedrooms with wardrobes above.',
      'Fit a staircase-side storage and display wall in a duplex where the stairs open into the living room.',
      'Choose moisture-resistant boards and good ventilation for a ground-floor flat in a low-lying pocket.',
      'Make a terrace-facing room into a quiet study with fitted shelves and a daybed.',
    ],
    access:
      'Roads are generally less congested than in the inner city, but some approaches may be narrow in newer pockets, and water can collect after heavy rain. Plan delivery dates outside the wettest days of the monsoon. Many buildings are low-rise without a lift, so we check stair access when we visit.',
    style:
      'Space and light allow a fresher look: light woods, clean lines and open storage with closed cabinets below. Larger rooms can handle a bolder accent wall or a contrasting kitchen colour without feeling crowded.',
    landmarks: ['Sarsuna College'],
    nearby: ['behala', 'sakherbazar', 'thakurpukur', 'parnasree'],
    faqs: [
      {
        question: 'Does monsoon waterlogging affect interior work in Sarsuna?',
        answer:
          'It can affect delivery and ground-floor floors. Low-lying pockets may collect water after heavy rain, so we avoid delivery on the worst days and recommend moisture-resistant boards and raised bases for ground-floor cabinets. We discuss the specific plot at the free site visit.',
      },
      {
        question:
          'We are building a new house here. When should we involve you?',
        answer:
          'Early is better. If you share plans before walls and wiring are finished, we can suggest points for kitchen plumbing, wardrobe positions and lighting. We cannot approve building plans, which need a licensed architect and municipal sanction, but our input saves rework later.',
      },
      {
        question: 'Do you take on whole-house interiors on several floors?',
        answer:
          'Yes. We design the whole house together so materials and style stay consistent, then deliver in stages if you prefer. You receive an itemised estimate and 3D visualisation, and the 45-day delivery period starts only after you approve the design.',
      },
    ],
  },
  {
    slug: 'brahmapur',
    name: 'Brahmapur',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Brahmapur is a residential area on the far southern edge of Kolkata, close to Garia and Bansdroni. Its streets are lined with family houses and a local bazaar serves daily needs, and the feel is that of a suburb rather than the old city.',
    housingStock:
      'This is mostly a family-built suburb. Independent houses of two to four floors are common, often with several generations living together, and low-rise apartment blocks have been added on plots that once held single houses. Buildings are generally newer than those in the inner city, though older homes remain. Because ownership is often within one family, renovations are usually planned over several years.',
    homes: [
      {
        type: 'Independent family house',
        size: '1,200–2,400 sq ft (3–4 BHK)',
        note: 'Interiors are planned floor by floor, with separate kitchens or a shared dining space depending on the household.',
      },
      {
        type: 'Flat on a former house plot',
        size: '750–1,250 sq ft (2–3 BHK)',
        note: 'A small study corner often joins the kitchen and wardrobe brief when children are in school.',
      },
      {
        type: 'Ground-floor house portion',
        size: '650–1,100 sq ft (2 BHK)',
        note: 'Owners want durable, damp-resistant interiors that handle monsoon humidity.',
      },
    ],
    briefs: [
      'Plan a joint-family kitchen with extra counter space and an adjoining dining area for large gatherings.',
      'Build wardrobes and a work desk into a bedroom for a young adult who works from home.',
      'Set up a pooja unit and a storage wall for festival items in a house that hosts relatives during Pujas.',
      'Fit moisture-resistant kitchen and bathroom units on a ground floor where humidity builds up in the monsoon.',
    ],
    access:
      'Main roads are manageable, but several residential lanes are narrow, and some low-lying pockets hold water after heavy rain. Most buildings are low-rise, so stairs matter more than lifts. We confirm the route for panels at the site visit and avoid scheduling large deliveries on days of heavy rain.',
    style:
      'Family homes here suit a warm, practical look: wood-toned laminates, light walls and plenty of closed storage. Rooms usually have space for a statement piece, such as a carved-style pooja panel or a feature wall in the living room.',
    landmarks: [],
    nearby: ['garia', 'bansdroni', 'patuli', 'santoshpur'],
    faqs: [
      {
        question: 'Is Brahmapur too far for you to take up work?',
        answer:
          'No. Our head office and workshop in Tangra serve Kolkata and the rest of West Bengal. We measure at your home, send panels by road and fit on site. Distances do affect travel time, so we agree delivery dates carefully and confirm them with you before work starts.',
      },
      {
        question:
          'Our ground floor gets damp in the monsoon. What do you suggest?',
        answer:
          'We check the walls and floor for existing damp at the site measurement. Moisture-resistant boards, sealed edges and cabinet bases raised off the floor help. If the damp comes through the wall or floor, that needs repair by a waterproofing specialist first, and we say so honestly.',
      },
      {
        question: 'Can we plan interiors in stages as the family grows?',
        answer:
          'Yes. We design the whole house in one plan so style stays consistent, then you choose which floors or rooms to build first. Each stage has its own itemised estimate, and each stage is delivered 45 days after its design is signed off.',
      },
    ],
  },
  {
    slug: 'bansdroni',
    name: 'Bansdroni',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Bansdroni is a residential neighbourhood in the south of Kolkata, close to Naktala and Garia. Its local market and bus routes serve a mix of older houses and newer apartment buildings.',
    housingStock:
      'Bansdroni took shape as a residential extension of southern Kolkata, with houses built on individually owned plots. Many streets hold independent houses of two to three floors, often extended as families grew, alongside low-rise apartment blocks. Newer buildings have replaced some older houses. Residents are largely long-term owners, and renovations often involve upgrading ageing kitchens and bathrooms in homes that are decades old.',
    homes: [
      {
        type: 'Older independent house floor',
        size: '800–1,500 sq ft (2–3 BHK)',
        note: 'Owners ask for new kitchens and bathrooms, rewiring and wardrobes that suit fixed room sizes.',
      },
      {
        type: 'Apartment in a small block',
        size: '700–1,200 sq ft (2–3 BHK)',
        note: 'Kitchen and bedroom storage come first, and a compact dining space is fitted where the plan allows.',
      },
      {
        type: 'Newer apartment',
        size: '900–1,400 sq ft (2–3 BHK)',
        note: 'These flats may arrive with only basic finishes, so the brief is lighting, a pooja unit and a study corner planned together.',
      },
    ],
    briefs: [
      'Rebuild a small, dated kitchen into a modular layout with a proper chimney and room for a washing machine.',
      'Replace painted wooden almirahs with built-in wardrobes that use the full height of the room.',
      'Create a home study in a corner of a bedroom with a desk, shelves and good task lighting.',
      'Fit a TV unit and a display wall into a living room that doubles as a dining area.',
    ],
    access:
      "Residential lanes can be narrow and lined with parked scooters and cars, and market days bring extra crowding. Many buildings are low-rise, so panels are often carried up stairs. We check turns, doorways and parking at the site visit, and confirm your society's rules on work hours.",
    style:
      'Clean, practical interiors suit family homes here: neutral walls, simple wood-look finishes and well-planned storage. Because rooms are often compact, light colours and slimline handles keep things from feeling heavy.',
    landmarks: ['Bansdroni Bazar'],
    nearby: ['brahmapur', 'garia', 'naktala', 'netaji-nagar'],
    faqs: [
      {
        question:
          'My house is decades old. Can the wiring support a new kitchen?',
        answer:
          'Sometimes it cannot without upgrades. New kitchens add loads such as a chimney, induction hob and washing machine. At the site measurement we check visible wiring and switches and tell you where a licensed electrician should upgrade circuits first. We coordinate that work so it is ready before cabinets are fitted.',
      },
      {
        question: 'How long does a kitchen and wardrobe job take?',
        answer:
          'Each project depends on its size, but the 45-day delivery period counts from design sign-off. The process starts with a free consultation and site measurement, then an itemised estimate and 3D visualisation. Repairs, if needed, happen before fitting so that the schedule holds.',
      },
      {
        question: 'Do you work in flats where parking is a problem?',
        answer:
          'Yes. We plan delivery with smaller vehicles and quieter hours when lanes are tight. At the site visit we mark where a vehicle can stop and how far panels must be carried. Please tell us about gate timings or society restrictions so nothing delays the fitting.',
      },
    ],
    geo: { lat: 22.47, lng: 88.357 },
  },
];
