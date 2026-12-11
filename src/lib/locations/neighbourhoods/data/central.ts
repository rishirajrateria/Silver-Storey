import type { NeighbourhoodData } from '../types';

export const CENTRAL_NEIGHBOURHOODS: NeighbourhoodData[] = [
  {
    slug: 'park-street',
    name: 'Park Street',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      'Park Street, officially Mother Teresa Sarani, is the restaurant and nightlife spine of central Kolkata. Homes sit on and around it, tucked between old churches, colleges, cemeteries and busy commercial buildings.',
    housingStock:
      'Housing here is a mix of old multi-storey blocks, a few colonial-era houses and a smaller number of newer apartment buildings squeezed between offices and restaurants. Many flats are in buildings that are decades old, often owned by long-standing families or let to tenants and professionals. Ceilings tend to be high, rooms generous, and the services (wiring, plumbing, balconies) are frequently original. Many owners renovate rather than rebuild, so the work is usually about modernising inside an existing shell.',
    homes: [
      {
        type: 'Old-block flat with high ceilings',
        size: '900–1,600 sq ft (2–3 BHK)',
        note: 'Owners usually want wiring and plumbing replaced and a modern kitchen fitted without losing the room height.',
      },
      {
        type: 'Compact apartment above or beside commercial space',
        size: '500–800 sq ft (1–2 BHK)',
        note: 'Often bought or leased by professionals who ask for smart storage and noise-resistant bedrooms.',
      },
      {
        type: 'Colonial-era house or upper floor',
        size: '1,800–3,000 sq ft (3–4 BHK)',
        note: 'Owners often ask us to keep period doors, floors and windows while upgrading kitchens and bathrooms.',
      },
    ],
    briefs: [
      'Replace old wiring and concealed pipework behind new wardrobes and kitchen units in a flat that has not been renovated for decades.',
      'Fit a modular kitchen into a long, narrow original kitchen without blocking the window or the older ventilation duct.',
      'Soundproof a bedroom facing the street so late-evening traffic and restaurant noise do not reach the bed.',
      'Use the high ceiling for a loft above wardrobes and a mezzanine-style study corner.',
    ],
    access:
      'Many buildings on and near Park Street have narrow gates, shared stairwells and lifts that are small or missing, so long panels are best made in the workshop and carried in pieces. Parking in the area is tight and kerbside loading can be restricted at busy hours, so we plan deliveries for off-peak times. Older societies often limit working hours and may ask for a deposit or written permission before renovation begins, so check with your association early.',
    style:
      'Interiors that respect the proportions of an older building work best here: warm timber tones, simple panelling, muted wall colours and a few strong pieces. Restraint suits the neighbourhood better than heavy decoration, and good lighting does the rest.',
    landmarks: [
      'Asiatic Society',
      'South Park Street Cemetery',
      "St. Xavier's College",
      'Park Street metro station',
    ],
    nearby: ['entally', 'ballygunge', 'bhowanipore', 'hazra'],
    faqs: [
      {
        question:
          'Can an old Park Street flat be renovated without damaging the building?',
        answer:
          'Usually yes, if the work stays inside your flat and avoids structural walls. We survey first, mark load-bearing walls, check old wiring and pipes, and plan around them. Some societies want a written permission or an engineer’s note before breaking walls, so ask your association before the work is scheduled.',
      },
      {
        question:
          'How do you manage material delivery on Park Street where parking is tight?',
        answer:
          'We make the modular components in our Tangra workshop and bring them finished, in pieces that fit your lift or stairwell. Deliveries are timed for quieter hours, and we confirm gate and loading rules with your building first so that no single trip needs the road blocked for long.',
      },
      {
        question:
          'Is it practical to put a modern kitchen into a flat in an older Park Street block?',
        answer:
          'Yes. Old kitchens are often long and narrow with a single window and a fixed ventilation duct. We measure on site, fit units to the real dimensions rather than catalogue sizes, and renew water and drain lines behind the units so the new kitchen lasts, even if the building is old.',
      },
    ],
    geo: { lat: 22.553, lng: 88.352 },
    pin: ['700016'],
  },
  {
    slug: 'tangra',
    name: 'Tangra',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      'Tangra lies in eastern central Kolkata, known for its Chinese food and its small factories and godowns. It is also where Silver Storey has its head office and in-house workshop.',
    housingStock:
      'Tangra is a working neighbourhood of small factories, godowns, older low-rise houses and apartment blocks that have been added over the years. Many homes are modest family buildings, some with a shop or workshop on the ground floor, and a number of newer apartment buildings stand beside them. Services vary a great deal from lane to lane, and some lanes may hold water after heavy monsoon rain, so ask neighbours how yours behaves. Owners often renovate in phases while still living in the house.',
    homes: [
      {
        type: 'Family house with shop or workshop below',
        size: '800–1,400 sq ft living area (2–3 BHK)',
        note: 'Owners usually want the residential floors fitted out separately and neatly from the working floor beneath.',
      },
      {
        type: 'Small apartment in a low-rise block',
        size: '550–950 sq ft (1–2 BHK)',
        note: 'Buyers usually ask for wardrobes, a modular kitchen and a TV unit, with storage that does not crowd the room.',
      },
      {
        type: 'Newer mid-size apartment',
        size: '950–1,400 sq ft (2–3 BHK)',
        note: 'A move-in set of false ceiling, wardrobes and kitchen is the usual starting point.',
      },
    ],
    briefs: [
      'Fit out the residential floors of a shop-house with a separate, tidy entrance and a kitchen kept clear of the dust from below.',
      'Choose water-resistant boards for the ground and lower floors, where monsoon dampness can reach cupboards and skirting.',
      'Convert a compact two-room flat into a workable 2BHK with a wardrobe wall and a fold-away dining table.',
      'Plan phased work for a family that wants to stay in the house while one room at a time is finished.',
    ],
    access:
      'Lanes in Tangra can be narrow and shared with small trucks and carts, so large vehicles may not reach every door and materials sometimes need to be carried the last stretch. Many buildings have no lift. Parking is limited, and some stretches flood briefly after heavy rain, which can delay deliveries. Because our workshop is nearby, short transfers and quick corrections are often possible, but timings still depend on the lane and the season.',
    style:
      'Practical, hard-wearing interiors suit most homes here: easy-clean laminates, sealed surfaces near the floor, simple colours and storage planned for family life. Bright finishes help in lanes where daylight is limited.',
    landmarks: ['Tangra Chinatown eateries', 'Chinese temples of Tangra'],
    nearby: ['entally', 'em-bypass', 'beliaghata', 'phoolbagan'],
    faqs: [
      {
        question: 'Is Silver Storey really based in Tangra?',
        answer:
          'Yes. Our head office and in-house workshop are in Tangra, Kolkata. For homes in Tangra this usually means a short trip for measurement visits, and the same team can follow up without a long journey. Timings still depend on traffic and the lane your building is on.',
      },
      {
        question:
          'Will monsoon waterlogging in the lanes affect my interiors in Tangra?',
        answer:
          'It can, mostly at ground level. In areas that see water, we avoid plain MDF and low wooden skirting, and use water-resistant boards and raised plinths for kitchens and cupboards. Upper-floor homes are far less exposed. Tell us how your lane behaves in heavy rain so the specification suits it.',
      },
      {
        question:
          'Can you renovate the living floors of a Tangra shop-house while we keep running the shop?',
        answer:
          'Generally yes. We plan the work in phases, keep dust and noise away from the working floor, and agree a clear access path for workers and materials. The timeline is set in writing after measurement, so you know which rooms are unavailable and for how long.',
      },
    ],
    geo: { lat: 22.55, lng: 88.393 },
  },
  {
    slug: 'entally',
    name: 'Entally',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      'Entally sits in the dense eastern part of central Kolkata, close to Sealdah and the busy roads that link the old city to the Bypass side. Homes here are old, compact and closely packed.',
    housingStock:
      'Entally mixes very old buildings with a layer of newer apartment blocks built on small plots. Many flats are in older multi-storey buildings that have changed hands within families for years, while some streets have narrow lanes and tightly packed houses. Rooms are often small, ceilings are moderately high, and shared walls are the norm. Older plumbing and wiring are common, and renovations are frequently about fixing seepage and modernising kitchens and bathrooms rather than redesigning layouts.',
    homes: [
      {
        type: 'Old family flat in a multi-storey block',
        size: '600–1,000 sq ft (2 BHK)',
        note: 'Families often ask for a fresh kitchen, new bathroom fittings and storage that does not use up floor space.',
      },
      {
        type: 'Small plot apartment in a newer building',
        size: '550–900 sq ft (1–2 BHK)',
        note: 'Owners usually want a full-height wardrobe, a TV panel and a kitchen fitted compactly within a tight plan.',
      },
      {
        type: 'Older independent house',
        size: '900–1,600 sq ft over two or three floors',
        note: 'Owners often want a floor upgraded for a married child, with shared services kept intact.',
      },
    ],
    briefs: [
      'Open up a small, dark room with lighter laminates, mirrored shutters and layered ceiling lights instead of heavy dark panelling.',
      'Re-do a bathroom with fresh waterproofing before new tiles and fittings go in, to stop seepage into the flat below.',
      'Fit a wardrobe wall and a fold-down study desk into a second bedroom of limited width.',
      'Replace worn old kitchen counters and cabinets with modular units sized to the actual wall.',
    ],
    access:
      'Several roads around Entally are crowded and lanes can be tight, so large delivery vehicles may have to stop some distance from the building and materials be carried in. Many older buildings have narrow stairs and no lift, so prefabricated pieces are cut to carry-friendly sizes. Parking is scarce and neighbours are close, so working hours and noise should be agreed with the association and nearby residents before work begins.',
    style:
      'Space-saving, light-coloured interiors work best: pale laminates, simple handles, built-in storage that goes up to the ceiling and a few mirrors or glossy fronts to bounce light into small rooms.',
    landmarks: [
      'Sealdah station (nearby)',
      'Entally Market',
      'Beniapukur area',
    ],
    nearby: ['tangra', 'park-street', 'beliaghata', 'phoolbagan', 'maniktala'],
    faqs: [
      {
        question:
          'Can you fix seepage before doing interiors in an old Entally flat?',
        answer:
          'We treat waterproofing as step one. We inspect bathrooms, walls and ceilings for dampness, repair or re-waterproof what is leaking, and only then fit boards and finishes. Where the source is in a shared wall or the flat above, we tell you so you can raise it with your association.',
      },
      {
        question: 'How do you make a small Entally flat feel bigger?',
        answer:
          'By choosing storage that uses wall height rather than floor area. Full-height wardrobes, a slim modular kitchen, light colours and good lighting help. We prepare 3D visuals before work starts so you can see how furniture and walkways fit, and adjust the plan before anything is built.',
      },
      {
        question:
          'Is getting materials into an old Entally building a problem for you?',
        answer:
          'We plan for it. The workshop builds units in parts sized to fit narrow stairs and small lifts, and our team carries them up. We ask early whether the lane allows a vehicle to stop, and confirm the building’s permitted delivery hours with your society before the first load.',
      },
    ],
    geo: { lat: 22.559, lng: 88.373 },
    pin: ['700014'],
  },
  {
    slug: 'hazra',
    name: 'Hazra',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      'Hazra is a busy south-central crossing near Kalighat and Bhowanipore, with shops along Hazra Road and old family neighbourhoods around it; Chetla lies a little further towards the canal side.',
    housingStock:
      'Around Hazra the housing is largely old: family-owned multi-storey buildings, flats that have been divided between relatives, and a scattering of newer apartment blocks on rebuilt plots. Many owners have lived in the same building for generations. Rooms are often modest and the floor plans reflect older habits, with a separate puja corner and a storeroom. Wiring and plumbing may need renewing, and the shared walls are thick but sometimes damp.',
    homes: [
      {
        type: 'Joint-family flat in an older building',
        size: '800–1,300 sq ft (2–3 BHK)',
        note: 'Families usually want a dedicated puja unit, a bigger kitchen and storage for many people’s belongings.',
      },
      {
        type: 'Rebuilt-plot apartment',
        size: '700–1,100 sq ft (2 BHK)',
        note: 'Kitchen, wardrobes and living-room storage are done together to match.',
      },
      {
        type: 'Divided floor of an old house',
        size: '500–900 sq ft (1–2 BHK)',
        note: 'Owners usually ask for clean, sensible renovation of kitchen and bathroom with limited changes to walls.',
      },
    ],
    briefs: [
      'Build a wall-mounted puja unit with doors, lighting and a small lamp shelf inside a living room without taking over the wall.',
      'Plan a family kitchen with a separate wet zone for washing and a dry zone for storage, with space for a large pressure cooker and a pantry shelf.',
      'Fit shared wardrobes and storage so that the belongings of several family members do not clutter the passage.',
      'Repaint and re-light an old flat so the thick walls and long corridors feel less dim.',
    ],
    access:
      'Roads near Hazra are crowded with market traffic, rickshaws and parked vehicles, so large delivery vehicles can find it hard to reach the door. Market stalls can narrow the street at midday, so we bring materials early in the morning. Association rules on working hours vary by building, so confirm them before work begins.',
    style:
      'Homes here suit warm, practical interiors: wood-look laminates, brass or steel handles, plain walls and cupboards that put family storage first. A tidy puja corner and a cheerful kitchen matter more here than showpiece décor.',
    landmarks: [
      'Hazra Road crossing',
      'Kalighat Temple (nearby)',
      'Chetla area',
      'Jatin Das Park metro station (nearby)',
    ],
    nearby: [
      'kalighat',
      'bhowanipore',
      'rashbehari',
      'alipore',
      'southern-avenue',
    ],
    faqs: [
      {
        question:
          'Can you build a proper puja unit into a Hazra flat without losing living space?',
        answer:
          'Yes. We usually fit a wall-mounted or corner unit with a shelf for lamps, doors that close, and a small light inside, and keep it clear of the kitchen and bathroom walls. It is measured to your wall, so the main walking path is not narrowed.',
      },
      {
        question:
          'Is it possible to renovate a Hazra flat while the rest of the family lives in it?',
        answer:
          'Often it is, if the work is planned room by room. We agree an order of rooms, protect floors and furniture, and keep dust to one area at a time. The schedule is written down after measurement, so each room’s dates are known in advance.',
      },
      {
        question:
          'Does dampness in older Hazra buildings affect new wardrobes and kitchen cabinets?',
        answer:
          'It can, especially on external or shared walls. We check for seepage first, specify water-resistant boards for kitchens and bathrooms, leave a small gap behind wardrobes on damp walls and use anti-fungal primer where needed, so the new storage is not harmed.',
      },
    ],
    geo: { lat: 22.519, lng: 88.347 },
  },
  {
    slug: 'lansdowne',
    name: 'Lansdowne',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      'Lansdowne is a quieter residential pocket of south-central Kolkata close to Rashbehari and not far from Southern Avenue, centred on Lansdowne Road and its lanes of older flats and houses.',
    housingStock:
      'The streets here are lined with older residential buildings and mid-rise blocks, many of them private apartments in buildings several decades old, with a few newer rebuilds. Ground-floor car parking is common but tight, and roads feel calmer than the main arteries nearby. Interiors tend to be original, so wiring, kitchen counters and bathroom fittings are often due for replacement. Owners are often long-term residents who want a refresh that keeps the home’s comfortable character.',
    homes: [
      {
        type: 'Older apartment in a mid-rise block',
        size: '900–1,400 sq ft (2–3 BHK)',
        note: 'Owners usually want kitchens and bathrooms redone and a better lighting plan for the living room.',
      },
      {
        type: 'Rebuilt-plot apartment',
        size: '1,000–1,500 sq ft (2–3 BHK)',
        note: 'The master bedroom suite and kitchen are usually the first priorities.',
      },
      {
        type: 'Older independent house floor',
        size: '1,200–2,000 sq ft',
        note: 'Residents often ask us to keep its character while updating storage, kitchen and wiring.',
      },
    ],
    briefs: [
      'Redesign a worn kitchen with modular units and a proper chimney connection while keeping the old pantry door and layout.',
      'Create a compact home office in a corner of the bedroom for an adult who now works from home.',
      'Swap old marble-chip or mosaic bathroom surfaces for modern tiles and fittings with fresh waterproofing.',
      'Plan lighting for an older flat with limited windows so the rooms are comfortable in the evening.',
    ],
    access:
      'Lanes off Lansdowne Road are generally quieter than the main roads, but they can still be narrow and lined with parked cars. Many buildings have a small lift or none, and older blocks may allow only certain hours for deliveries. Ask your association whether a deposit or notice is required for renovation. Because roads can fill at peak hours, deliveries are scheduled for the middle of the day when possible.',
    style:
      'Quiet, refined interiors suit these streets: soft neutrals, natural wood finishes, tidy handle-less cabinets and softer lighting. Interiors should feel settled rather than showy, in keeping with an established residential area.',
    landmarks: [
      'Lansdowne Road',
      'Sarat Bose Road (nearby)',
      'Rashbehari Avenue (nearby)',
    ],
    nearby: [
      'rashbehari',
      'southern-avenue',
      'bhowanipore',
      'kalighat',
      'hazra',
    ],
    faqs: [
      {
        question:
          'How do you update an older Lansdowne flat while keeping its character?',
        answer:
          'We keep what is sound and worth keeping, such as original doors, window frames or floor patterns, and replace what has worn out: wiring, kitchen counters, bathroom fittings. New storage is designed to match the proportions of the rooms, so the flat feels refreshed rather than redone.',
      },
      {
        question:
          'Do I need permission from my society for renovation in Lansdowne?',
        answer:
          'Most older buildings and societies ask for some form of notice or written permission, and some want a deposit. Rules differ by building, so check with your association before work starts. We can provide a written scope of work to attach to your application.',
      },
      {
        question:
          'Can a small bedroom in a Lansdowne flat double as a work-from-home space?',
        answer:
          'Yes. A wall-mounted desk, shelves above and a wardrobe with a fold-out section can fit a work corner into a compact bedroom. We draw it in 3D first so you can check clearances, chair movement and lighting before anything is made.',
      },
    ],
    geo: { lat: 22.527, lng: 88.35 },
  },
  {
    slug: 'maniktala',
    name: 'Maniktala',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      'Maniktala is a long-established, busy neighbourhood in north-central Kolkata, around the Maniktala Main Road and its market, with older homes and apartment blocks sitting close to the Circular Canal and the Ultadanga side.',
    housingStock:
      'Maniktala has dense older housing: family-owned multi-storey buildings, partitioned floors and some newer apartments built on small plots. Many homes have been in the same families for generations, and layouts can be a patchwork of additions. Walls may be damp near the canal side and in older lanes, and wiring is often dated. Renovations are often partial: a kitchen one year, a bathroom the next, then bedrooms.',
    homes: [
      {
        type: 'Older family flat in a multi-storey block',
        size: '700–1,200 sq ft (2–3 BHK)',
        note: 'Residents usually ask for a modern kitchen, new bathroom and better storage in the main bedroom.',
      },
      {
        type: 'Newer small-plot apartment',
        size: '600–1,000 sq ft (2 BHK)',
        note: 'The TV panel, wardrobes and a compact dining corner are often done in one go.',
      },
      {
        type: 'Older house divided between relatives',
        size: '600–1,100 sq ft per floor',
        note: 'Families often ask for matching interiors across floors while the services stay shared.',
      },
    ],
    briefs: [
      'Refit a kitchen in stages, starting with the counter and cabinets, then adding a chimney and tiles when the budget allows.',
      'Add a wardrobe and a study table to a bedroom that also serves as a children’s room.',
      'Correct damp patches on exterior walls before painting and fitting wardrobes, so that the new work lasts.',
      'Match the interiors of two floors in a shared family house so both feel part of the same home.',
    ],
    access:
      'The main road is congested and lanes around Maniktala are tight, with market traffic and parked two-wheelers. Large vehicles may stop at the nearest point and materials are carried in, which suits our prefabricated pieces. Check whether your building has a service stair or only a single shared one. Because of the dense surroundings, agree working hours with neighbours and your association in advance, and expect deliveries to be timed away from market peaks.',
    style:
      'Simple, durable interiors suit these homes: lighter laminates to brighten rooms, practical storage, easy-clean kitchen surfaces and a consistent colour scheme across rooms that were added or finished at different times, so the home reads as one.',
    landmarks: [
      'Maniktala Main Road',
      'Maniktala Market',
      'Ultadanga (nearby)',
      'Circular Canal (nearby)',
    ],
    nearby: [
      'phoolbagan',
      'kankurgachi',
      'ultadanga',
      'beliaghata',
      'shyambazar',
    ],
    faqs: [
      {
        question:
          'Can interiors be done in stages in a Maniktala home to match the budget?',
        answer:
          'Yes. Many families start with the kitchen or bathroom and add other rooms later. We plan the overall design and an itemised estimate up front, so each stage fits the next in finish and colour and nothing is redone later. Each stage has its own written scope.',
      },
      {
        question: 'How do you handle damp walls near the canal in Maniktala?',
        answer:
          'We trace the source first, whether external cracks, a leaking pipe or rising damp, and treat it before any paint or panelling goes on. Wet areas get water-resistant boards. If a canal-side wall stays damp, we may suggest a freestanding wardrobe in its place.',
      },
      {
        question:
          'What if the lane to my Maniktala building is too narrow for a delivery vehicle?',
        answer:
          'That is common here. Our units are built in the workshop in sizes that can be hand-carried, so a vehicle can stop at the nearest point and the team carries the pieces the rest of the way. We confirm the route and timings on the measurement visit.',
      },
    ],
    geo: { lat: 22.584, lng: 88.381 },
    pin: ['700054'],
  },
  {
    slug: 'em-bypass',
    name: 'EM Bypass',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      'The Eastern Metropolitan Bypass is the long road running along the eastern edge of Kolkata, lined with hospitals, malls, hotels and many newer housing complexes that stretch from Ultadanga down towards Mukundapur and the Garia side.',
    housingStock:
      'Along the Bypass and its connecting roads, housing is mostly newer: multi-storey apartment complexes, some gated, built in the last couple of decades, alongside older neighbourhoods whose lanes meet the road. Flats are typically larger and more regular than in the old city, with lifts, parking and association offices. Many buyers are first-time owners or families moving from older parts of the city. The variety is wide, so details depend on the specific complex.',
    homes: [
      {
        type: 'Mid-size apartment in a newer complex',
        size: '900–1,500 sq ft (2–3 BHK)',
        note: 'Families usually ask for a complete package with a modular kitchen, wardrobes and a decorative living area.',
      },
      {
        type: 'Larger apartment in a gated complex',
        size: '1,500–2,400 sq ft (3–4 BHK)',
        note: 'Owners often ask for a full design with a master suite, a study and a proper dining area.',
      },
      {
        type: 'Older house or flat on a side lane',
        size: '700–1,300 sq ft (2–3 BHK)',
        note: 'Residents usually ask for renovation of kitchen, bathroom and storage within an existing layout.',
      },
    ],
    briefs: [
      'Furnish a newly handed-over apartment from bare shell to move-in, including kitchen, wardrobes, lights and false ceiling.',
      'Make a balcony-facing living room feel connected to the outdoors, with a low TV unit and a seating corner.',
      'Add a study and guest room in a three-bedroom flat for a family that works from home.',
      'Plan interiors around road noise on the Bypass-facing side, with sound-reducing windows, sealed gaps and heavier curtains.',
    ],
    access:
      'Large complexes along the Bypass generally have security gates, goods lifts or service lifts and a visitor registration process, but the rules differ by complex. Many require material passes, fixed working hours and sometimes a deposit. Because the main road is busy, vehicle timing matters, so deliveries are booked in advance with the complex’s management. We carry out the measurement visit first to confirm which lift and entrance to use.',
    style:
      'Contemporary, clean-lined interiors suit these newer apartments: handle-less shutters, soft neutrals, practical finishes and well-planned lighting. Because the apartments are regular in shape, there is room for crisp built-in storage.',
    landmarks: [
      'Eastern Metropolitan Bypass',
      'Science City',
      'Ruby General Hospital',
    ],
    nearby: ['tangra', 'beliaghata', 'kasba', 'anandapur', 'mukundapur'],
    faqs: [
      {
        question:
          'What should I check with my EM Bypass complex before starting interiors?',
        answer:
          'Ask about permitted working hours, whether a deposit or material pass is needed, which lift and entrance to use for deliveries, and any restrictions on noisy work. Rules differ widely from one complex to another, so we ask for the written guidelines before scheduling.',
      },
      {
        question:
          'How do you handle traffic noise on the Bypass side of my flat?',
        answer:
          'We cannot remove it, but we can reduce it. Thicker window glazing, sealed gaps, heavier curtains and placing wardrobes or bookshelves on the road-facing wall help. We discuss these options during the design stage, since some depend on what your society allows on windows.',
      },
      {
        question:
          'Is it possible to finish a new EM Bypass flat within 45 days?',
        answer:
          'Our delivery window is 45 days from final design sign-off, with the design and itemised estimate prepared before that. A new bare-shell flat with a clear working window and no major civil change is usually the most straightforward kind of project, but access rules in your complex can affect the schedule.',
      },
    ],
    geo: { lat: 22.535, lng: 88.397 },
  },
  {
    slug: 'beliaghata',
    name: 'Beliaghata',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      'Beliaghata is an east-central Kolkata neighbourhood along the canal, near the Bypass and Salt Lake side, with hospitals, a busy main road and a mix of older lanes and newer apartment blocks.',
    housingStock:
      'Beliaghata has older houses and small blocks near the canal and main road, and more recent apartment buildings on newly built plots. Many families have lived here for generations, while newer buyers include people who want to be near the Bypass and Salt Lake. Parts of the area are low-lying, so ground-floor dampness and monsoon waterlogging can be a concern in some lanes. Buildings vary in age, services and lift access.',
    homes: [
      {
        type: 'Older family house or floor',
        size: '700–1,300 sq ft (2–3 BHK)',
        note: 'Owners usually ask for fresh kitchens, bathrooms and wardrobes while keeping the existing room layout.',
      },
      {
        type: 'Newer apartment on a small plot',
        size: '650–1,100 sq ft (2 BHK)',
        note: 'First homes often start with kitchen, wardrobes and lights, with décor kept for later.',
      },
      {
        type: 'Larger apartment in a newer block',
        size: '1,000–1,600 sq ft (3 BHK)',
        note: 'Families usually ask for a modern kitchen, a master bedroom suite and a tidy living room.',
      },
    ],
    briefs: [
      'Keep cupboard bases and skirting clear of the floor line in a ground-floor home, where lane water after heavy rain can reach the house.',
      'Fit a complete 2BHK within a tight budget, prioritising kitchen, wardrobes and lighting before décor.',
      'Replace worn kitchen and bathroom fittings in an older house without disturbing the family’s routine.',
      'Plan a master suite with a dressing area for a three-bedroom flat that has a single large bedroom.',
    ],
    access:
      'The main road is busy and some inner lanes are narrow, so delivery vehicles may park a short distance away and the team carries panels in. Older buildings may have no lift, while newer blocks often have a small one. Some low-lying streets can be waterlogged after heavy rain, which may delay deliveries on those days. Ask your association about working hours and any deposit before work begins.',
    style:
      'Practical, easy-to-maintain interiors suit most homes here: moisture-resistant boards, simple light colours, durable kitchen surfaces and clear storage. Modern touches such as profile lights and a feature wall work well in newer apartments.',
    landmarks: [
      'Beliaghata Main Road',
      'ID and BG Hospital',
      'Circular Canal (nearby)',
      'Salt Lake (nearby)',
    ],
    nearby: ['phoolbagan', 'tangra', 'em-bypass', 'entally', 'salt-lake'],
    faqs: [
      {
        question:
          'Will monsoon waterlogging in parts of Beliaghata damage new interiors?',
        answer:
          'It can, mainly on the ground floor. Near the canal, water that rises in a lane can reach skirting and the base of cupboards, so we plan sealed edges and keep timber-based boards off the floor line. Upper floors rarely face this. Mention how your street behaves in a downpour and we will specify to suit.',
      },
      {
        question:
          'Can I get a full 2BHK done in Beliaghata for a first home on a set budget?',
        answer:
          'Yes. We measure the flat, build an itemised estimate and show it in 3D before work starts, so you can see what each part costs. If the total is too high, we adjust scope, for example by phasing décor later, rather than reducing material quality in the kitchen or wardrobes.',
      },
      {
        question:
          'How easy is it to reach Beliaghata for a site visit from your Tangra workshop?',
        answer:
          'Tangra and Beliaghata are neighbouring parts of east-central Kolkata, so a site visit is a short trip, though road traffic affects timing at peak hours. Because of this, measurements, follow-up visits and quick corrections are usually easy to arrange.',
      },
    ],
    geo: { lat: 22.564, lng: 88.395 },
    pin: ['700010'],
  },
  {
    slug: 'phoolbagan',
    name: 'Phoolbagan',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      'Phoolbagan is a compact neighbourhood in east-central Kolkata beside the canal, close to Narkeldanga, Maniktala and Beliaghata, made up of tightly packed lanes and older residential buildings.',
    housingStock:
      'Houses here are packed close together along narrow lanes, with older buildings that have been added to or divided over the years and a few newer apartment blocks on rebuilt plots. Many flats are small and families often share a building across floors. Some sections near the canal are low-lying and prone to damp. Layouts are tight, so storage and compact fittings matter more than extra rooms.',
    homes: [
      {
        type: 'Small flat in an older block',
        size: '450–800 sq ft (1–2 BHK)',
        note: 'Owners usually ask for compact kitchens, full-height wardrobes and a dining space that folds away.',
      },
      {
        type: 'Floor of a shared family house',
        size: '600–1,000 sq ft (2 BHK)',
        note: 'Families usually ask for repairs, a new kitchen and bath, and storage for a larger household.',
      },
      {
        type: 'Newer apartment on a rebuilt plot',
        size: '650–1,000 sq ft (2 BHK)',
        note: 'Wardrobes, kitchen and one living-room panel cover most requests.',
      },
    ],
    briefs: [
      'Fit a modular kitchen into a very narrow room with a single wall run and a compact hob and sink arrangement.',
      'Add a fold-down dining table and slim wardrobes to a small flat where every inch counts.',
      'Re-do waterproofing and replace fittings in an older bathroom beside a shared wall.',
      'Fit shared-family storage on a single floor without blocking the passage between rooms.',
    ],
    access:
      'Lanes are narrow and neighbours very close, so even a small delivery vehicle may not reach the door. Panels are carried the last stretch, often up narrow stairs with no lift. Noise and dust travel quickly through shared walls, so agreeing working hours with neighbours is important. Parking is limited, and low-lying lanes can flood in heavy rain, which can affect delivery dates.',
    style:
      'Small homes here need light colours, mirrored or glossy fronts, slim fittings and clever, multi-purpose furniture. Keeping the colour palette tight across rooms helps a small flat feel less cluttered.',
    landmarks: ['Circular Canal (nearby)', 'Narkeldanga Main Road (nearby)'],
    nearby: ['beliaghata', 'maniktala', 'ultadanga', 'kankurgachi', 'entally'],
    faqs: [
      {
        question:
          'Can a full modular kitchen fit in a very small Phoolbagan flat?',
        answer:
          'Usually yes, with a compact design. We measure the room, choose slimmer units, place the sink, hob and fridge to keep a clear path, and use wall cabinets and corner fittings to gain storage. We show it in 3D first, so you can check how it works before building.',
      },
      {
        question:
          'How do you avoid disturbing neighbours during a Phoolbagan renovation?',
        answer:
          'Most of the noisy work, such as cutting and drilling, is done in the workshop, so the on-site work is mostly fitting. We still agree working hours with your neighbours and association, keep stairs clear, and clean up daily. Shared walls here carry sound, so a heads-up helps.',
      },
      {
        question:
          'Is damp a worry for new wardrobes in Phoolbagan homes near the canal?',
        answer:
          'It can be, mostly on outer walls in low lanes. We check the wall, treat what we find, and prefer storage that sits slightly off a cold external wall so air can move behind it and panels do not swell.',
      },
    ],
    geo: { lat: 22.575, lng: 88.389 },
  },
];
