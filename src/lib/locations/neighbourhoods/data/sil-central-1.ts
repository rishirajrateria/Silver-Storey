import type { NeighbourhoodData } from '../types';

/** Central Siliguri, first batch: the main roads, the station and market areas, and older residential pockets. */
export const SIL_CENTRAL_1_NEIGHBOURHOODS: NeighbourhoodData[] = [
  {
    slug: 'hill-cart-road',
    name: 'Hill Cart Road',
    city: 'siliguri',
    zone: 'Central Siliguri',
    summary:
      'Hill Cart Road is the long main artery that runs through Siliguri and on towards Darjeeling. Its frontage is mostly commercial, with showrooms, hotels and offices at street level and flats above or in the lanes behind.',
    housingStock:
      'The street itself is largely shopfronts and offices, so homes tend to be flats above commercial premises, older family buildings that were partly converted, and newer apartments set slightly back. Many upper-floor homes belong to trading families who also run the business below. Behind the frontage, lanes of older independent houses sit close to the traffic, noise and dust of the main road.',
    homes: [
      {
        type: 'Flat above a shop or office',
        size: '700–1,200 sq ft (2–3 BHK)',
        note: 'A limited floor area calls for bedrooms planned away from the road side and storage that makes the most of every wall.',
      },
      {
        type: 'Family building with business below',
        size: '1,200–2,000 sq ft (3–4 BHK)',
        note: 'Joint families ask for a home floor with separate bedrooms, a shared kitchen and a small pooja niche, kept apart from the working floors.',
      },
      {
        type: 'Newer apartment set back from the road',
        size: '900–1,500 sq ft (2–3 BHK)',
        note: 'Buyers of bare flats usually want a turnkey package covering kitchen, storage, a television wall and lighting.',
      },
    ],
    briefs: [
      'Shift the bedrooms of a first-floor flat to the quiet rear, with heavy curtains and wardrobes along the wall that faces the road.',
      'Fit a desk-and-shelf work corner into a trading family’s flat, keeping ledgers and invoices away from the living room.',
      'Plan a kitchen of modular units, with a strong chimney and ducted exhaust, in an upper-floor flat where cooking smells otherwise drift through the whole home.',
      'Use washable paint and sealed laminates on lower walls, where grime from passing traffic gathers first.',
    ],
    access:
      'Loading and parking along the main road are tight through most of the day, so a delivery truck may need to stop in a side lane and units are carried up the final stretch. Upper-floor homes above shops often rely on a steep staircase alone. Check with your building owner whether drilling and material entry need prior notice. The site visit is where we confirm what the stairs and entrance allow.',
    style:
      'Homes above a busy road tend to want calm, bright rooms that feel removed from the street. Light woods, pale walls and plain handles work well, with easy-to-wipe surfaces and curtains that can be cleaned often.',
    landmarks: ['Hong Kong Market'],
    nearby: [
      'sevoke-road',
      'siliguri-junction',
      'burrabazar-market',
      'hakimpara',
      'mahabir-sthan',
    ],
    faqs: [
      {
        question:
          'I live above a shop on Hill Cart Road. Can the flat still be redesigned properly?',
        answer:
          'Yes. Many flats over shops get daylight only at the front and back, so we plan around that. On the measurement visit we note the light, the stairs and the wall condition, then plan storage and rooms to suit. An itemised estimate and 3D visuals follow, so you can see the result before work starts.',
      },
      {
        question:
          'How do you deliver modular units to a crowded main road like this?',
        answer:
          'The units are built in our workshop and travel by truck, so timing matters. We fix the delivery slot with you beforehand, usually away from peak traffic, and check stairs or lifts at the site visit. Tell us early if the building owner limits when vehicles can stop.',
      },
      {
        question:
          'Will road dust and noise affect which materials you recommend?',
        answer:
          'They influence the finish more than the material. We lean towards sealed, wipeable surfaces and well-fitted windows and doors, and we suggest placing bedrooms at the rear where the plan allows. Damp is the other concern in the monsoon, so wet areas get boards rated for moisture, plus a vent or exhaust fan.',
      },
    ],
  },
  {
    slug: 'sevoke-road',
    name: 'Sevoke Road',
    city: 'siliguri',
    zone: 'Central Siliguri',
    summary:
      'Sevoke Road heads north-east out of the town centre towards Sevoke and the Teesta side. Along it, shops and offices sit among newer apartment blocks and long-established family houses.',
    housingStock:
      'Newer apartment blocks have spread along parts of this road, and many are handed over as bare shells with only floors, walls and basic plumbing in place. Between the blocks you can still find older independent houses on family plots, some now surrounded by taller neighbours. The same building can hold very different briefs, from a first-time buyer’s empty flat to an older family’s long-awaited refit.',
    homes: [
      {
        type: 'New apartment handed over as a bare shell',
        size: '850–1,500 sq ft (2–3 BHK)',
        note: 'Owners often ask for a complete turnkey package, from false ceiling and wiring plans to kitchen, wardrobes and a pooja unit.',
      },
      {
        type: 'Older independent house on a family plot',
        size: '1,500–2,800 sq ft (3–4 BHK)',
        note: 'Kitchens and bathrooms in these houses are often due a refit, with wardrobes added while a verandah or an existing staircase stays.',
      },
      {
        type: 'Flat in a mid-sized block with a few floors',
        size: '1,000–1,600 sq ft (2–3 BHK)',
        note: 'Owners often want a balcony converted into usable utility or study space and a kitchen that connects to a dining area.',
      },
    ],
    briefs: [
      'Plan electrical points, false ceiling and storage on paper first for a new flat that arrives with bare concrete walls.',
      'Replace a cramped old kitchen in a family house with a modular layout and a separate store for rice, tea and dry goods.',
      'Turn a balcony into a utility corner with laminated shelves that cope with the monsoon spray.',
      'Give a child’s room a study desk and full-height wardrobes, keeping the window unblocked for daylight.',
      'Fix tall units firmly to the wall, since this is a high-seismic region.',
    ],
    access:
      'Newer blocks usually have lifts and a loading area, but the road is crowded and trucks may need to wait in a side lane. Associations commonly set working hours and sometimes require notice or a deposit before material comes in; rules differ from block to block. Older plots may have narrow gates, which we check when we measure.',
    style:
      'Buyers in the newer blocks often favour a clean, contemporary look with light wood tones and a darker accent wall. In the older houses, keeping some character, such as a timber door or a verandah, tends to sit better than a full break from the past.',
    landmarks: [],
    nearby: ['hill-cart-road', 'pradhan-nagar', 'prasanna-nagar'],
    faqs: [
      {
        question:
          'My new flat on Sevoke Road is unfinished. Where should we begin?',
        answer:
          'Start with the free consultation and a site measurement while the flat is still bare, because electrical points, ceiling heights and plumbing positions are easiest to change at that stage. Next come an itemised estimate and a 3D visualisation, and work begins after possession. Check your association’s rules on working hours first.',
      },
      {
        question:
          'Can you work in a block where the association controls material entry?',
        answer:
          'Yes, and it is common. We ask you for the association’s rules at the start, such as permitted hours, lift use and any deposit, and plan deliveries around them. Our installation team travels from Kolkata, so we agree dates in advance and avoid arriving without permission in place.',
      },
      {
        question:
          'Is it sensible to keep an older house here or rebuild it entirely?',
        answer:
          'That is a decision for you and a structural engineer, not an interior designer. What we can do is refit the interior of a sound house, covering kitchen, bathrooms, storage and lighting. If an engineer advises structural work first, we plan our work to follow it.',
      },
    ],
  },
  {
    slug: 'siliguri-junction',
    name: 'Siliguri Junction',
    city: 'siliguri',
    zone: 'Central Siliguri',
    summary:
      'Siliguri Junction is the area around the railway station and the bus terminus close to it. It is busy with travellers, lodges and small businesses, and homes are tucked in among them.',
    housingStock:
      'This is mainly a transport and lodging district, so homes are fewer and often sit on upper floors above shops, small hotels and booking offices. Older family houses may still be found in the lanes away from the station, some shared between several relatives. Where flats are let out, owners tend to want durable, simple interiors rather than elaborate ones.',
    homes: [
      {
        type: 'Rented or let-out flat above commercial units',
        size: '500–900 sq ft (1–2 BHK)',
        note: 'Owners of let-out flats usually want fixed wardrobes and an easy-wipe kitchen that survives changes of tenant.',
      },
      {
        type: 'Shared family house in a side lane',
        size: '1,200–2,200 sq ft (3–4 BHK)',
        note: 'Relatives who share one house often ask for separate living zones, extra storage and a kitchen that two households can use.',
      },
    ],
    briefs: [
      'Fit a small hotel-style guest room with a wardrobe, luggage shelf and bedside storage for a family home that takes in visiting relatives.',
      'Refit a rented one-bedroom flat with laminate wardrobes and a basic kitchen that tolerates frequent changes of tenant.',
      'Create a quiet study corner in a flat where station announcements and bus horns carry through the day.',
      'Divide one large old room into two bedrooms with fitted wardrobes serving as the partition.',
    ],
    access:
      'Traffic near the station and the buses is dense and unpredictable, so we plan site visits and deliveries for quieter hours and keep the truck stop short. Lanes near the station are tight, and some buildings have no lift. Parking is scarce, so agree a place for the vehicle with your owner or neighbours before delivery.',
    style:
      'Practical beats showy in a district built around arrivals and departures. Mid-tone finishes that hide fingerprints, laminated surfaces that wipe clean and good window sealing for noise are usually better choices than delicate or glossy materials.',
    landmarks: ['Siliguri Junction railway station'],
    nearby: [
      'hill-cart-road',
      'mahabir-sthan',
      'hakimpara',
      'burrabazar-market',
    ],
    faqs: [
      {
        question:
          'Can you fit out a flat near the station that I plan to let out?',
        answer:
          'Yes. For rental flats we suggest sturdy, plain finishes: branded laminates, a simple modular kitchen and fixed wardrobes so tenants need little extra furniture. We keep the choices modest and easy to repair. The itemised estimate shows what each room costs before you decide.',
      },
      {
        question:
          'How do you manage deliveries near such a crowded transport area?',
        answer:
          'We avoid peak hours where we can, agree a stopping point in advance and keep the unloading short. Because units travel by truck, the schedule is planned around the road, not decided on the day. Tell us early about any narrow lanes or steps between the road and your door.',
      },
      {
        question: 'Can noise from trains and buses be reduced indoors?',
        answer:
          'Only partly, and interiors alone cannot remove it. Good window fittings, curtains and soft furnishings help, as does placing bedrooms on the quieter side and using wardrobes along the noisiest wall. We discuss the layout at the design stage, so you see these choices in the 3D views.',
      },
    ],
  },
  {
    slug: 'burrabazar-market',
    name: 'Burrabazar',
    city: 'siliguri',
    zone: 'Central Siliguri',
    summary:
      'Burrabazar is a dense wholesale and trading quarter of Siliguri, a warren of narrow lanes with shops, warehouses and storerooms. It is almost entirely commercial, and the homes here are mostly on upper floors.',
    housingStock:
      'Many buildings are working premises, with stock at street level and the owner’s family living above or behind. Buildings are often tall, narrow and joined together, and some may have been added to over the years. Family and business space can overlap, and more than one generation may share a building. Newer flats are likely to be few in the heart of the market.',
    homes: [
      {
        type: 'Family floors above a trading shop',
        size: '800–1,600 sq ft (2–4 BHK)',
        note: 'Owners usually want the home floors kept distinct from the stock below, with a proper pooja area and generous cupboards.',
      },
      {
        type: 'Shop-cum-house in an older joined building',
        size: '1,000–2,000 sq ft (3–4 BHK)',
        note: 'An upper floor can be modernised with a new kitchen and bathrooms without disturbing the business below.',
      },
    ],
    briefs: [
      'Add built-in storage to every free wall of an upper-floor flat, so household goods stay apart from the shop’s stock.',
      'Create a private family entrance and a small sitting area on the first floor above a busy shop.',
      'Fit a larger kitchen with a utility counter for a joint household that cooks for many people at festival times.',
      'Rewire and conceal pipework in an old upper floor during a refit, with electrical changes carried out by a qualified electrician.',
    ],
    access:
      'Lanes are narrow, often crowded with handcarts and goods vehicles, and a large truck may not enter at all. Plan for units to be unloaded at the nearest point and carried in by hand, which takes time and may mean smaller panels. In many buildings the only way up is a narrow stair, so we measure every turn and doorway during the site visit.',
    style:
      'Families here often want a homely, well-organised look that separates family space from working space. Warm woods, a pooja corner with some traditional detailing and plenty of lidded or door-fronted cupboards suit the way these homes are lived in.',
    landmarks: [],
    nearby: [
      'hill-cart-road',
      'hakimpara',
      'mahabir-sthan',
      'siliguri-junction',
    ],
    faqs: [
      {
        question:
          'Do you design homes inside a commercial market such as Burrabazar?',
        answer:
          'Yes, if the home is the part we are asked to fit out. We design the family floors, such as kitchen, bedrooms, storage and pooja space. Shop or stockroom fit-outs are a different brief, so please ask us before assuming they are included. The consultation, site measurement and itemised estimate work the same as for any other flat.',
      },
      {
        question: 'How would modular units get into a narrow lane?',
        answer:
          'Units arrive from Tangra in manageable panels and sections, which are carried the final stretch by hand if the lane is too tight for a truck. We measure stairs, bends and doorways in advance so the pieces are sized to fit. Timing is agreed with you so the work avoids the busiest trading hours.',
      },
      {
        question:
          'Can storage be added without crowding an already tight upper floor?',
        answer:
          'Often yes. We use loft cabinets, under-bed storage and full-height wardrobes along walls that are otherwise unused, and keep floor space open. Whether a wall can hold heavy fittings depends on the building, so we check it on site, and a structural engineer should be consulted for any doubtful wall.',
      },
    ],
  },
  {
    slug: 'burdwan-road',
    name: 'Burdwan Road',
    city: 'siliguri',
    zone: 'Central Siliguri',
    summary:
      'Burdwan Road is a main road in central Siliguri, lined with shops, offices and professional premises. Behind it, quieter residential streets hold older houses and some newer apartment buildings.',
    housingStock:
      'The road itself is mostly commercial, with homes above the frontage or in the side streets. In those streets you find older independent houses, some divided between brothers or cousins, and some mid-sized apartment blocks. Professionals and business owners who want to stay near the centre may live here, so home offices and consulting rooms are worth planning for.',
    homes: [
      {
        type: 'Apartment in a mid-sized block',
        size: '900–1,500 sq ft (2–3 BHK)',
        note: 'A full interior package is a frequent request, often with one bedroom planned as a work-from-home room.',
      },
      {
        type: 'Older family house divided between relatives',
        size: '1,500–2,500 sq ft (3–4 BHK)',
        note: 'Where relatives share a house, each floor often gets its own kitchen and bathroom, with a shared entrance and a common pooja room.',
      },
      {
        type: 'Flat above a shop or clinic',
        size: '700–1,100 sq ft (2 BHK)',
        note: 'A long, narrow plan calls for storage-heavy bedrooms and a compact kitchen.',
      },
    ],
    briefs: [
      'Set up a study room with a desk, shelving and a lockable file cabinet in a three-bedroom apartment.',
      'Split a large old house into two or three independent floors, each with its own modular kitchen.',
      'Replace tired bathroom cabinetry in an older house with moisture-resistant boards and new waterproofing under the fittings.',
      'Add a fitted shoe and umbrella cabinet at the entrance, since monsoon rain comes in on every visit.',
    ],
    access:
      'Parking is limited along the road, so bigger vehicles may have to unload in a side street. Some side streets are tight, and some blocks have lifts too small for long panels. Associations often set rules on working hours, which we ask about early and plan around.',
    style:
      'A tidy, understated look suits households who also work from home or receive clients in the front room. Neutral walls, wood-look laminates and well-planned lighting give a professional but welcoming result.',
    landmarks: [],
    nearby: ['burrabazar-market', 'hill-cart-road', 'hakimpara'],
    faqs: [
      {
        question:
          'Can you include a small work area when designing a flat off Burdwan Road?',
        answer:
          'Yes. A desk with shelving and a closed file cabinet can fit into a bedroom corner or a converted balcony. We plan power points and lighting for it during the design stage, and the 3D views show how it looks beside the rest of the room before anything is built.',
      },
      {
        question: 'We share an older house between brothers. Is that possible?',
        answer:
          'Yes, that can work. We can plan each floor as a separate home with its own kitchen and storage, while the pooja room and entrance stay shared. At the consultation we note who uses which floor, then prepare one itemised estimate split by floor, so costs are easy to divide.',
      },
      {
        question:
          'Do wooden cupboards suffer in the monsoon in an older house here?',
        answer:
          'It can be, in older houses with seepage or poor ventilation. We recommend sealed boards and branded laminates, keep cabinets slightly away from damp walls, and flag leaks that need repair first. Repairing the leak or seepage always comes before new carpentry, otherwise any material will suffer.',
      },
    ],
  },
  {
    slug: 'hakimpara',
    name: 'Hakimpara',
    city: 'siliguri',
    zone: 'Central Siliguri',
    summary:
      'Hakimpara is an established residential part of central Siliguri, close to the town’s main roads. Many of its family houses are long standing, with newer buildings appearing slowly between them.',
    housingStock:
      'Older homes are easy to find here: ground-plus-one houses, some with tin or sloping roofs added over time and some with verandahs facing the lane. Many may have passed from one generation to the next and been extended in stages, so floor levels and wall thicknesses can vary within one house. A smaller number of newer apartment buildings have replaced old plots.',
    homes: [
      {
        type: 'Old ground-plus-one family house',
        size: '1,200–2,400 sq ft (3–4 BHK)',
        note: 'New kitchen, bathrooms and wiring are often the starting point, with the original rooms, doors and verandah kept in place.',
      },
      {
        type: 'Extended house with a rooftop room',
        size: '1,500–2,600 sq ft (3–5 BHK)',
        note: 'A top-floor home for a married son needs storage and a new kitchen, planned after an engineer has approved any addition.',
      },
      {
        type: 'Newer apartment on a redeveloped plot',
        size: '900–1,400 sq ft (2–3 BHK)',
        note: 'Buyers want a turnkey interior for a bare flat that has to feel less closed-in than the lanes outside.',
      },
    ],
    briefs: [
      'Refit a ground-floor kitchen in an old house, lifting cabinets off the damp floor and adding a ventilation point.',
      'Replace old, exposed wiring with concealed runs when walls are opened, with the electrical work done by a licensed electrician.',
      'Keep a timber-framed door or window and fit new wardrobes around it, instead of replacing everything.',
      'Plan storage on a stair landing in a house where every room is already full.',
    ],
    access:
      'Lanes are narrow and often shared with parked scooters, so the truck may have to wait at the lane mouth while panels are walked in. Old houses can have steep stairs and low doorways, which limit panel sizes. Because neighbours are close, we agree noisy work hours with the family first.',
    style:
      'Older houses reward a gentle hand. Warm timber tones, simple lines and a few restored details, such as a painted door or a tiled floor patch, keep the character of the house while adding modern kitchens and storage.',
    landmarks: [],
    nearby: [
      'hill-cart-road',
      'burrabazar-market',
      'mahabir-sthan',
      'siliguri-junction',
      'mahananda-para',
    ],
    faqs: [
      {
        question:
          'Can you renovate an old Hakimpara house without changing its layout?',
        answer:
          'Yes. Many owners prefer to keep the rooms as they are and upgrade what sits inside them: kitchen, bathrooms, wiring and storage. When we measure, we record damp, cracks and uneven floors. Any crack or wall concern belongs with a structural engineer, and we plan our work after theirs.',
      },
      {
        question:
          'Old walls here get damp in the rains. What do you do about it?',
        answer:
          'We look for the source first, whether it is a leaking pipe, a roof edge or rising damp, because carpentry fixed over wet walls fails. Once that is dealt with, we use boards rated for moisture, leave an air gap behind tall cabinets and plan ventilation so the wall can breathe.',
      },
      {
        question:
          'Is it a problem that our lane is too narrow for a delivery truck?',
        answer:
          'No, but it needs planning. Panels are cut in Tangra, trucked to Siliguri and then walked in from wherever the vehicle can halt. We measure the lane, stairs and doorways during the site visit and size panels to suit, so the work does not stall on delivery day.',
      },
    ],
  },
  {
    slug: 'mahabir-sthan',
    name: 'Mahabir Sthan',
    city: 'siliguri',
    zone: 'Central Siliguri',
    summary:
      'Mahabir Sthan takes its name from a temple and lies in central Siliguri, where daily worship and festival gatherings shape the lanes. Shops, older homes and flats sit side by side.',
    housingStock:
      'Homes here range from older family houses on small plots to flats above shops, with some newer apartment buildings among them. Some households span several generations, and many homes keep a prominent place for worship. Because the temple is likely to draw crowds on festival days, it makes sense to plan family events, visitors and deliveries around those dates.',
    homes: [
      {
        type: 'Family house near the temple lanes',
        size: '1,200–2,200 sq ft (3–4 BHK)',
        note: 'Planning starts with a generous pooja room or niche, then a modernised kitchen and a big living room for guests at festivals.',
      },
      {
        type: 'Flat above shops in the market lanes',
        size: '700–1,200 sq ft (2–3 BHK)',
        note: 'Residents usually want well-planned cupboards and a layout that copes with visitors without crowding the bedrooms.',
      },
    ],
    briefs: [
      'Design a pooja unit with a lamp shelf, closed storage for ritual items and a light-coloured backdrop in a joint family’s living room.',
      'Plan a flexible living room whose sofa and low tables can be cleared for a large festival gathering.',
      'Extend a kitchen with a second counter and tall storage for cooking in large quantities.',
      'Create a guest bedroom out of a spare room, with a wardrobe and a bed with drawers underneath.',
    ],
    access:
      'On festival days the lanes near the temple can be very crowded, so avoid scheduling deliveries then; tell us the dates and we will schedule around them. Outside those times, lanes are still narrow, and trucks may stop at a wider point nearby. We check stairs and lift sizes on site, and ask whether your building has rules for material entry.',
    style:
      'Warm and welcoming fits a locality built around family and worship. Wood tones, brass-coloured handles, softly lit niches and plenty of seating give the traditional feel owners often ask for, without making the rooms look heavy.',
    landmarks: ['Mahabir Sthan temple'],
    nearby: [
      'hill-cart-road',
      'siliguri-junction',
      'hakimpara',
      'burrabazar-market',
    ],
    faqs: [
      {
        question:
          'Can a pooja room be built into a small flat near Mahabir Sthan?',
        answer:
          'Yes. If there is no spare room, a wall unit with a raised shelf, closed doors and a small light can serve as the pooja space. We discuss placement with you at the consultation and show it in the 3D views. Positioning for religious or vastu reasons is your call, and we plan around it.',
      },
      {
        question:
          'We host many guests during festivals. How can the layout cope?',
        answer:
          'We design for flexibility: lighter, movable seating, a dining table that extends, and storage for bedding in beds and loft cabinets. The aim is to let the living area expand when needed and stay uncluttered the rest of the year. Each piece is itemised in the estimate, so you can add or drop items.',
      },
      {
        question: 'What delivery timing works given temple crowds nearby?',
        answer:
          'Aim for days outside festivals, and for early morning or late afternoon, when lanes are quieter. Tell us the dates your family expects visitors and we will schedule installation to avoid them. Units travel by road, so dates are fixed well ahead, not on the day.',
      },
    ],
  },
];
