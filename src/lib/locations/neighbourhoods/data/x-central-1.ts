import type { NeighbourhoodData } from '../types';

/** Central Kolkata, first batch: the Park Street belt, the Maidan edge and the old commercial and college core. */
export const X_CENTRAL_1_NEIGHBOURHOODS: NeighbourhoodData[] = [
  {
    slug: 'camac-street',
    name: 'Camac Street',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      'Camac Street is a short, busy road in the Park Street belt, lined with office towers, clinics and a scattering of older residential blocks. Most homes here sit above or beside commercial frontage.',
    housingStock:
      'Residential property is a minority on this road. You find a few mid-century apartment blocks with big rooms and thick walls, some flats in mixed-use buildings above offices, and newer high-rise apartments on cleared plots. Many older flats are held by long-standing owners or let to professionals who work nearby. Ground floors tend to be shops and offices, so shared stairs and service lines are often busy and ageing.',
    homes: [
      {
        type: 'Mid-century block flat',
        size: '1,000–1,600 sq ft (2–3 BHK)',
        note: 'Owners usually ask for a refit of kitchen, bathrooms and storage while keeping the generous room proportions.',
      },
      {
        type: 'Flat in a mixed-use high-rise',
        size: '1,400–2,400 sq ft (3–4 BHK)',
        note: 'Buyers want a full turnkey fit-out with quiet bedrooms, since traffic noise reaches the lower floors.',
      },
      {
        type: 'Compact flat used on working days',
        size: '500–850 sq ft (1–2 BHK)',
        note: 'Owners who work in the area ask for space-saving furniture and a proper workspace rather than a large living room.',
      },
    ],
    briefs: [
      'Build a small home office into a bedroom of a 2 BHK for someone who works from the flat but meets clients at an office downstairs.',
      'Add sound-reducing detailing, such as better window sealing and soft furnishings, in a flat that faces a traffic-heavy stretch.',
      'Replace tired kitchen units in a thick-walled older flat while keeping the original tall doors and ceiling height.',
      'Fit a compact modular wardrobe and a drop-leaf table into a one-bedroom flat that the owner uses on working days.',
    ],
    access:
      'Loading near this road can be difficult in office hours, so we schedule deliveries for early morning or weekends. Mixed-use buildings often have a single lift shared with offices, and managing bodies may set times for material movement. Parking is tight and parking rules vary, so we confirm lift size, working hours and where a vehicle can stand at the site visit.',
    style:
      'A restrained, work-friendly look suits the road: neutral walls, practical storage and one warm feature such as a timber panel or a good lamp. Sound-absorbing curtains and rugs help more here than elaborate ceilings.',
    landmarks: ['Kala Mandir'],
    nearby: [
      'park-street',
      'elgin-road',
      'loudon-street',
      'shakespeare-sarani',
      'ho-chi-minh-sarani',
    ],
    faqs: [
      {
        question: 'Can a flat above offices on Camac Street be made quiet?',
        answer:
          'A good deal can be done. We look at window fit, wall finish, curtains and furniture placement at the site measurement, and plan bedrooms away from the road side where the layout allows. It will reduce noise rather than remove it, and we say so in the estimate.',
      },
      {
        question:
          'What happens to deliveries on a road with heavy office traffic?',
        answer:
          'We schedule truck visits outside office rush hours and bring panels ready-cut from our Tangra workshop, so less work happens on site. Lift size and building rules are checked at the site visit, and please confirm any permission your managing body needs before dates are set.',
      },
      {
        question: 'Does a small flat need a full turnkey service?',
        answer:
          'Small flats often benefit most, because space is tight and one team coordinating carpentry, electrical and finishes avoids clashes. The process is the same for any size: consultation, site measurement, itemised estimate, 3D visualisation, then delivery within 45 days of design sign-off.',
      },
    ],
    geo: { lat: 22.548, lng: 88.352 },
  },
  {
    slug: 'elgin-road',
    name: 'Elgin Road',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      'Elgin Road, officially Lala Lajpat Rai Sarani, links the Park Street side of the city with Bhowanipore and Sarat Bose Road. Known for Netaji Bhawan, it carries heavy traffic but has quieter residential lanes tucked behind it.',
    housingStock:
      'Along the main road you see older apartment buildings, institutional compounds, clinics and offices. Behind it, side lanes hold older family houses and small blocks that have been divided into flats over the years. Where plots are held by several heirs, redevelopment can be slow, so a newer building may stand next to an old structure with deep verandahs and high windows.',
    homes: [
      {
        type: 'Older divided-house floor',
        size: '800–1,400 sq ft (2–3 BHK)',
        note: 'Families want wiring and plumbing renewed behind walls and a modern kitchen added without losing the high ceilings.',
      },
      {
        type: 'Mid-rise apartment',
        size: '1,100–1,900 sq ft (3 BHK)',
        note: 'Owners usually ask for complete interiors with a study and a pooja space within a fixed layout.',
      },
      {
        type: 'Flat near a clinic or nursing home',
        size: '600–1,000 sq ft (1–2 BHK)',
        note: 'People who need to be near a clinic look for easy-to-clean, practical interiors with storage for medicines and files.',
      },
    ],
    briefs: [
      'Rewire and re-plumb an older divided-house floor, then fit modular kitchen units that suit its original window openings.',
      'Fit a fold-out desk, bookshelves and task lighting in the second bedroom of a divided-house flat for a child who studies at home.',
      'Add a ramp-friendly layout, handrails and a safer bathroom in a flat for a parent with limited mobility.',
      'Build a pooja unit and extra storage into a mid-rise apartment where the layout cannot move.',
    ],
    access:
      'Heavy vehicles can only stop where traffic allows, and the narrower lanes behind the road may not take a larger truck at all. Older buildings can have steep stairs and no lift, which affects how we carry panels and appliances. Societies and neighbours often ask for notice before drilling, and we plan around that.',
    style:
      'Warm timber tones, simple lines and well-lit work corners suit Elgin Road homes. Many owners prefer interiors that feel steady and uncluttered, with built-in storage that respects older features such as tall doors and louvred windows.',
    landmarks: ['Netaji Bhawan', 'Netaji Bhavan metro station'],
    nearby: [
      'bhowanipore',
      'camac-street',
      'loudon-street',
      'lord-sinha-road',
      'shakespeare-sarani',
    ],
    faqs: [
      {
        question:
          'Can an old Elgin Road house floor be refitted without reconstruction?',
        answer:
          'In most cases yes. At the site measurement we check wiring, plumbing, damp and wall condition, then plan new work around them. Anything structural is a matter for a structural engineer and your co-owners, and we keep interior work strictly inside the existing walls.',
      },
      {
        question: 'Will traffic on the main road affect our interior schedule?',
        answer:
          'It can affect delivery time more than the work itself. We plan truck visits around peak hours, and bring pre-cut panels from our Tangra workshop so site work is shorter. Delivery within 45 days is counted from design sign-off, and we flag any access delay early.',
      },
      {
        question:
          'We share the property with other heirs. Can you still start work?',
        answer:
          'We can prepare the design, estimate and visualisation for your floor, but we suggest all co-owners agree in writing on which parts you may change before work begins. This protects you if a neighbour or society raises a question later.',
      },
    ],
    geo: { lat: 22.538, lng: 88.352 },
  },
  {
    slug: 'chowringhee',
    name: 'Chowringhee',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      'Chowringhee, officially Jawaharlal Nehru Road, runs along the eastern edge of the Maidan. It is mainly a stretch of heritage buildings, offices, hotels, shops and museums, with very few homes.',
    housingStock:
      'This is mostly commercial and institutional ground. Behind the frontage are colonial-era buildings divided into offices, small hotels and a few flats. Heritage rules may apply to older frontages, so exterior changes can be limited. Interiors often have very high ceilings, tall shuttered windows and thick masonry walls, which are hard to chase for new wiring.',
    homes: [
      {
        type: 'Colonial-era building flat',
        size: '900–1,800 sq ft (2–3 BHK)',
        note: 'Owners ask for modern kitchens and bathrooms fitted inside very high rooms without hiding original shutters and floors.',
      },
      {
        type: 'Flat above shops or offices',
        size: '700–1,300 sq ft (1–3 BHK)',
        note: 'These homes need acoustic care, secure storage and a clear separation from the working floors below.',
      },
    ],
    briefs: [
      'Install a modern kitchen and bathroom in a flat with very high ceilings, using surface-run conduits where thick walls cannot be chased.',
      'Add a mezzanine-style sleeping or storage platform in a tall single room to use the height.',
      'Restore timber floors and tall windows while adding concealed lighting and fans suited to high ceilings.',
      'Fit a compact desk and display shelves into a small flat used as a town base.',
    ],
    access:
      'Traffic on this road is heavy for most of the day and parking is restricted, so deliveries are best timed early or on quiet days. Many buildings are old, with narrow stairs or slow lifts, and managing bodies or owners of the whole building often have to approve work. Heritage-related rules may apply, which we help you check before plans are fixed.',
    style:
      'Interiors that respect the building tend to age best here: pale walls to carry light into deep rooms, dark timber accents and simple, well-proportioned storage. Strong, ornate fittings can fight the architecture, so we keep things restrained.',
    landmarks: ['Indian Museum', 'The Maidan'],
    nearby: ['park-street', 'camac-street', 'shakespeare-sarani', 'elgin-road'],
    faqs: [
      {
        question:
          'Do heritage rules limit what we can do inside a Chowringhee flat?',
        answer:
          'Rules vary by building, and some older frontages are protected. Interior work is usually more flexible than exterior work, but you should confirm with your building owners and the relevant authority before starting. We design within what you confirm and can note any restrictions in the estimate.',
      },
      {
        question: 'How do you deal with very high ceilings and thick walls?',
        answer:
          'We measure carefully because tall rooms change how cabinets, lighting and fans are chosen. Where walls cannot be chased, electrical and plumbing lines can be run on the surface and neatly boxed. We show these choices in the 3D visualisation before you sign off.',
      },
      {
        question: 'Is it practical to renovate when the road is so busy?',
        answer:
          'Yes, with planning. Deliveries are timed around traffic, we pre-cut panels at the Tangra workshop to keep on-site hours short, and we confirm lift access and building rules at the site visit. A free consultation and site measurement come first.',
      },
    ],
    geo: { lat: 22.56, lng: 88.351 },
  },
  {
    slug: 'bowbazar',
    name: 'Bowbazar',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      'Bowbazar is an old, crowded part of central Kolkata between Sealdah, College Street and Burrabazar. It is known for jewellers, old mansions, small workshops and a long history of mixed communities.',
    housingStock:
      'Narrow lanes hold multi-storey old houses split among families, buildings with shops at ground level, and older community housing, including the Anglo-Indian settlement at Bow Barracks. Many structures are very old, with shared walls and lime-plaster finishes. Some owners hold small flats inherited over generations, so repair and condition checks come before any decoration.',
    homes: [
      {
        type: 'Floor in an old shared house',
        size: '500–900 sq ft (1–2 BHK)',
        note: 'Owners usually ask for dependable repairs, new wiring and waterproofing before a simple, bright refit.',
      },
      {
        type: 'Flat above a shop or workshop',
        size: '450–800 sq ft (1–2 BHK)',
        note: 'Residents want good storage, a properly separated kitchen and some protection from noise and dust.',
      },
      {
        type: 'Older community-housing unit',
        size: '350–700 sq ft (1–2 BHK)',
        note: 'Families need smart space use, usually storage built into walls and a convertible sleeping area.',
      },
    ],
    briefs: [
      'Check and waterproof an old floor with seepage, then fit new wiring and a modular kitchen sized for narrow rooms.',
      'Add built-in wardrobes and a bed-with-storage to a small bedroom for a growing family sharing a flat.',
      "Separate a workshop-adjacent flat's living area from dust and noise with better doors and sealed windows.",
      'Replace old plaster and flooring in a lime-plastered room while keeping its tall ceiling and wide wooden windows.',
    ],
    access:
      'Many lanes are too narrow for a standard truck, so panels are often carried in by hand over some distance. Streets are crowded most of the day and goods vehicle timing can be restricted, so we plan early deliveries and compact loads. Shared staircases need protection during work, and neighbours generally need advance notice.',
    style:
      'Practical and bright works best: light walls, a simple palette and fittings that are easy to clean in dusty lanes. Respecting old features, such as timber doors and tall ceilings, gives a flat character without costing extra floor area.',
    landmarks: ['Bowbazar metro station', 'Bow Barracks'],
    nearby: ['sealdah', 'college-street', 'burrabazar', 'chowringhee'],
    faqs: [
      {
        question:
          'Our building in Bowbazar is very old. Is it worth renovating inside?',
        answer:
          'Often yes, but repairs come first. We inspect damp, wiring and plaster at the site measurement and tell you what needs fixing before finishes go in. Structural concerns go to a structural engineer and the other owners, and we keep our work inside the existing walls.',
      },
      {
        question: 'How do you work in lanes too narrow for a truck?',
        answer:
          'We pre-cut and number panels at our Tangra workshop so they can be carried in by hand and assembled on site. We confirm lane width, staircase turns and lift availability during the site visit, and plan the delivery schedule accordingly.',
      },
      {
        question:
          'Can a small flat still get a full modular kitchen and wardrobes?',
        answer:
          'Yes. Modular units are made to measure, so they can be fitted into narrow rooms that standard furniture would not suit. We show the layout in a 3D visualisation first, and the itemised estimate lists each unit so you can adjust before approving.',
      },
    ],
    geo: { lat: 22.565, lng: 88.36 },
  },
  {
    slug: 'college-street',
    name: 'College Street',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      "College Street is the city's book and university district, around the University of Calcutta, Presidency University, Medical College and the Coffee House. Bookshops fill the ground floors while older flats and chambers sit above.",
    housingStock:
      "Buildings are mostly old, multi-storey and close together, with bookshops, printers and publishers at street level. Upper floors hold family flats, doctors' chambers, small offices and some shared lodging. Many have thick masonry, long balconies and shared stairwells. In buildings of this age, seepage from roofs and neighbouring walls is not unusual, so repairs are often a first step.",
    homes: [
      {
        type: 'Family flat above a bookshop',
        size: '600–1,100 sq ft (2–3 BHK)',
        note: 'Owners ask for fresh wiring, a better kitchen and enough shelving for family libraries.',
      },
      {
        type: "Doctor's chamber and residence combined",
        size: '800–1,400 sq ft',
        note: 'These owners want a clean, practical waiting and consulting area kept apart from private rooms.',
      },
      {
        type: 'Shared flat for students or staff',
        size: '450–800 sq ft (1–2 BHK)',
        note: 'Landlords look for sturdy, easily cleaned fittings and a bed, desk and storage per room.',
      },
    ],
    briefs: [
      'Build floor-to-ceiling bookshelves with closed storage beneath for a family with a large book collection.',
      'Convert part of a flat into a consulting room with its own entry and a separate waiting area.',
      'Refit a shared flat with a desk, bed and wardrobe in each room, using hard-wearing laminates that clean easily.',
      'Repair damp walls and seepage, then replaster and repaint rooms in a building that is decades old.',
    ],
    access:
      'The streets are crowded with pedestrians and book trade traffic, so large vehicles can stop only briefly. Upper-floor flats are often reached by narrow stairs with no lift, so carrying panels takes time and protection of shared stairways matters. Ground-floor shop owners and neighbours should be told in advance about noisy work or drilling.',
    style:
      'Warm, book-friendly interiors suit the area: dark timber, simple shelving, good reading lights and calm colours. Built-in storage is more valuable than furniture here because floor space is limited and book collections are heavy.',
    landmarks: [
      'University of Calcutta',
      'Presidency University',
      'Medical College Kolkata',
      'Indian Coffee House',
    ],
    nearby: ['bowbazar', 'sealdah', 'burrabazar', 'girish-park', 'jorasanko'],
    faqs: [
      {
        question:
          'Can you build heavy bookshelves in an older College Street flat?',
        answer:
          'Yes. We check wall condition at the site measurement and choose fixings and shelf spans to suit, since books are heavy. Where a wall is weak or damp, we advise repair first, and use floor-standing units in place of wall-hung ones where needed.',
      },
      {
        question: 'How do you handle seepage in older buildings here?',
        answer:
          'We look for damp at the site visit and note where it comes from, such as roof, bathroom or neighbouring wall. Fresh waterproofing and plaster repair come before cabinets or paint, and if the source lies outside your flat, we tell you so you can take it up with your managing committee.',
      },
      {
        question: 'Is a combined clinic and home layout possible?',
        answer:
          'Often it is, with a separate entrance, waiting area and privacy for family rooms. Whether a clinic is permitted in your building depends on your deed, society and local rules, which you should confirm first. We design the interior once that is clear.',
      },
    ],
    geo: { lat: 22.574, lng: 88.363 },
  },
  {
    slug: 'sealdah',
    name: 'Sealdah',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      "Sealdah is built around one of the city's major railway terminals, with courts, wholesale markets and Rajabazar on its sides. It is dense, busy and mostly commercial, with old homes in the lanes.",
    housingStock:
      'Around the station are hotels, offices, small shops and older tenement-style buildings. Residential floors sit above commercial ones or in lanes towards Rajabazar and Narkeldanga. Many buildings are decades old, with small rooms and wiring that has been added to over time. Newer flats exist but are less common, so renovation here is often about repair and making small homes work harder.',
    homes: [
      {
        type: 'Old tenement-style flat',
        size: '350–700 sq ft (1–2 BHK)',
        note: 'Owners need rewiring, new bathrooms and storage that does not eat into small rooms.',
      },
      {
        type: 'Flat above shops or offices',
        size: '500–900 sq ft (1–2 BHK)',
        note: 'Residents ask for sound control and secure entry separate from the commercial floors.',
      },
      {
        type: 'Small family flat in a newer building',
        size: '650–1,000 sq ft (2 BHK)',
        note: 'Owners of newer flats usually want one team to handle every room, with compact modular units and a space-saving living area.',
      },
    ],
    briefs: [
      'Rewire and replumb a small old flat, then fit a compact modular kitchen and bathroom with new waterproofing.',
      'Add storage under beds and over doors in a two-room flat so that the floor stays open for daily use.',
      'Seal and sound-reduce a bedroom that faces a busy road or railway-side lane.',
      'Set up a work-from-home table with shelves in a living room used as the main shared room.',
    ],
    access:
      'Road traffic around the station and markets is heavy for much of the day, so goods vehicles may only stop briefly. Many homes are in lanes that large vehicles cannot enter, and stairs are often steep with no lift. We plan early deliveries, protect shared staircases and give neighbours notice before noisy work.',
    style:
      'Simple, light and durable. Pale walls and glossless finishes keep small rooms from feeling closed in, while laminates and tiles that wipe clean cope with dust from the station area. Built-in furniture beats freestanding pieces in rooms this size.',
    landmarks: ['Sealdah Station', 'Sealdah Court'],
    nearby: [
      'bowbazar',
      'college-street',
      'entally',
      'narkeldanga',
      'maniktala',
    ],
    faqs: [
      {
        question:
          'Is noise from the station and main roads a problem for interiors?',
        answer:
          'It can be. We look at which rooms face the road or tracks and plan bedrooms on the quieter side where possible. Better sealing, soft furnishings and well-fitted doors reduce noise, though they cannot remove it. We explain what to expect in the estimate.',
      },
      {
        question: 'Can you work in a flat reached only by a narrow lane?',
        answer:
          'Yes. We make panels ready-cut at our Tangra workshop so they can be carried in by hand and assembled on site. Lane width, stair turns and lift availability are checked at the site visit, and deliveries are kept to quieter hours of the day.',
      },
      {
        question: 'Our flat has old wiring. Should that be done first?',
        answer:
          'Yes, wiring is best renewed before carpentry and finishes so that new walls and units do not have to be opened later. We check wiring condition at the site measurement and list rewiring as a separate line in the itemised estimate.',
      },
    ],
    geo: { lat: 22.568, lng: 88.37 },
  },
  {
    slug: 'burrabazar',
    name: 'Burrabazar',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      "Burrabazar is Kolkata's old wholesale district beside Howrah Bridge, a maze of lanes lined with trading houses, godowns and old family homes. Some traders still live above the shops and warehouses they work in.",
    housingStock:
      'Large multi-storey buildings house wholesale shops and godowns below, often with family flats on the upper floors. Some are older mansions built by trading families, others are commercial complexes with a few residential units. Buildings stand close together, with narrow staircases, shared walls and rooftop storage. Many upper floors are shared by several related households, so one flat may serve a large family.',
    homes: [
      {
        type: 'Joint-family flat above a trading house',
        size: '900–1,800 sq ft (3–4 BHK)',
        note: 'Families ask for a modern kitchen, multiple wardrobes and a pooja room within old, thick-walled rooms.',
      },
      {
        type: 'Upper-floor flat in a commercial building',
        size: '600–1,200 sq ft (2–3 BHK)',
        note: 'Owners want dust-resistant finishes and separated living space from the warehouse activity below.',
      },
    ],
    briefs: [
      'Fit a modern modular kitchen and a large pooja unit in an old joint-family home while keeping its high ceiling.',
      'Create separate sleeping zones with wardrobes for multiple generations sharing one floor.',
      'Seal windows and doors against dust and noise in a flat over a crowded lane or a godown.',
      'Fit lockable cabinets and a compact desk for ledgers and papers in a family flat above a trading house.',
    ],
    access:
      'Many lanes here are too narrow for a goods vehicle, and vehicle movement is usually restricted during the working day, so deliveries may need to arrive very early or late. Stairs are often steep and shared with commercial users, and some buildings have no passenger lift. Dense commercial blocks often have their own fire and safety rules, so we check with owners before any work begins.',
    style:
      'Homes here often combine practicality with tradition: strong storage, lasting laminates, warm woods and a prominent pooja space. Lighter paint and good lighting help older, deep rooms feel open without altering their character.',
    landmarks: [
      'Howrah Bridge',
      'Mullick Ghat flower market',
      'Nakhoda Masjid',
    ],
    nearby: [
      'bowbazar',
      'college-street',
      'jorasanko',
      'girish-park',
      'sovabazar',
    ],
    faqs: [
      {
        question: 'How do deliveries work when trucks cannot enter the lanes?',
        answer:
          'We bring panels pre-cut from our Tangra workshop and move them in small loads, often at early or late hours when restrictions allow. Hand carrying up narrow stairs is planned in advance, and we confirm access limits at the site visit before fixing dates.',
      },
      {
        question: 'Can a flat above a godown be made less dusty?',
        answer:
          'Better-fitted windows and doors, sealed joints and easy-to-clean finishes reduce dust and noise noticeably, although a flat next to heavy trade will never be fully free of either. We look at the airflow and entry points at the site measurement.',
      },
      {
        question: 'Do you handle large joint-family homes?',
        answer:
          'Yes. We plan room by room with separate storage for each household and shared spaces such as kitchen and pooja area, all shown in a 3D visualisation first. The itemised estimate lists each room so the family can agree on priorities before work begins.',
      },
    ],
    geo: { lat: 22.581, lng: 88.356 },
  },
  {
    slug: 'loudon-street',
    name: 'Loudon Street',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      'Loudon Street, officially Dr U N Brahmachari Street, is a mainly residential road between the Park Street belt and Elgin Road. It has older compounds, apartment blocks and Belle Vue Clinic, and is quieter than the main roads around it.',
    housingStock:
      'The road holds older bungalows, mid-century apartment blocks and some newer buildings on divided compounds. Many homes are held by long-time residents, and several large old houses have been split into flats. Plots are often generous and buildings set back, which gives more light and a calmer feel than the nearby main roads. Maintenance of ageing buildings, especially plumbing and roofs, is a common concern.',
    homes: [
      {
        type: 'Flat in a divided old house',
        size: '1,000–1,800 sq ft (2–3 BHK)',
        note: 'Families want new kitchens and bathrooms, plus storage fitted around original windows and high ceilings.',
      },
      {
        type: 'Mid-century apartment',
        size: '1,200–2,000 sq ft (3 BHK)',
        note: 'Owners often request a full refit with a study, dressing storage and a rearranged living and dining area.',
      },
      {
        type: 'Newer building apartment',
        size: '1,500–2,600 sq ft (3–4 BHK)',
        note: 'Owners of newer flats usually want one team to handle every room, with separate guest and family zones.',
      },
    ],
    briefs: [
      'Redo bathrooms and plumbing in a divided old house flat, hiding new lines inside walls that were originally exposed.',
      'Fit a study and library wall in a 3 BHK for a family with a school-going child and a work-from-home parent.',
      'Replace outdated cabinetry and counters in a kitchen while keeping the original window and ventilation.',
      'Create a dressing room and wardrobe wall in a main bedroom of a mid-century flat.',
    ],
    access:
      "Side-street parking is limited, and the clinic draws visitors through the day, so a delivery vehicle may have to wait for space. Older buildings often have small lifts or none. Residents' associations may set working hours and ask for notice, which we confirm during the site visit.",
    style:
      "Calm, layered interiors suit the road's quieter setback buildings: soft whites, natural timber, muted accent colours and good daylight. Classic, clean-lined furniture sits comfortably with older architecture and avoids looking out of place beside the original windows and doors.",
    landmarks: ['Belle Vue Clinic'],
    nearby: [
      'camac-street',
      'elgin-road',
      'shakespeare-sarani',
      'lord-sinha-road',
      'park-street',
    ],
    faqs: [
      {
        question:
          'Can you refit a flat in an old divided house on Loudon Street?',
        answer:
          'Yes. We check wiring, plumbing and damp at the site measurement, then plan new work inside the existing walls. Any structural question belongs with a structural engineer and the other owners, and we help you document what you are changing.',
      },
      {
        question: 'Is parking for work vehicles a concern here?',
        answer:
          'Sometimes. Street space is limited, so we plan short delivery windows and bring pre-cut panels from our Tangra workshop. We ask you to check with your society about any permissions or timing before dates are fixed.',
      },
      {
        question: 'Will new interiors suit an older building?',
        answer:
          'They can, if designed with the building in mind. We usually keep tall windows and doors visible, choose calm colours and make storage look built-in rather than added on. The 3D visualisation lets you see the result before you approve anything.',
      },
    ],
    geo: { lat: 22.543, lng: 88.353 },
  },
  {
    slug: 'shakespeare-sarani',
    name: 'Shakespeare Sarani',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      'Shakespeare Sarani, once called Theatre Road, runs through the Park Street belt and is home to Kala Mandir, offices and apartment blocks. Its theatre-era name still shapes its reputation as a place for arts and performance.',
    housingStock:
      'You find colonial-era buildings converted to offices and institutions, mid-century apartment blocks and newer residential towers on larger plots. Residential floors often sit within mixed-use buildings, where lifts, parking and shared services are managed by building associations. Older flats usually have wide verandahs and thick walls, while the newer ones have tighter, more regular layouts.',
    homes: [
      {
        type: 'Older apartment block flat',
        size: '1,000–1,700 sq ft (2–3 BHK)',
        note: 'Owners generally want modern kitchens, bathrooms and wardrobes that suit wide rooms and tall ceilings.',
      },
      {
        type: 'Flat in a newer residential tower',
        size: '1,300–2,400 sq ft (3–4 BHK)',
        note: 'Buyers ask for complete interiors with a separate work corner and good storage planning.',
      },
      {
        type: 'Flat in a mixed-use building',
        size: '700–1,300 sq ft (2 BHK)',
        note: 'Residents look for quiet bedrooms, durable finishes and efficient use of small living areas.',
      },
    ],
    briefs: [
      'Add a music or hobby corner, with shelving and acoustic soft finishes, to a living room for someone who plays or practises at home.',
      'Fit modular wardrobes in an older flat with wide verandahs, without blocking natural light.',
      'Reorganise a 3 BHK into clearer work, living and sleep zones for a couple who both work from home.',
      'Refit an ageing kitchen with moisture-resistant units and a better exhaust arrangement.',
    ],
    access:
      'Parking can be hard to find, especially near performances at Kala Mandir and in office hours, so we plan deliveries outside busy hours. Buildings differ widely: some have large lifts, others only narrow stairs. Associations may require advance permission and fixed working hours, and we confirm these at the site visit.',
    style:
      "A grown-up, understated look works well: neutral backdrops, tactile materials such as timber and cane, and modest accent colours. A few good display pieces feel at home here, given the road's link to art and theatre.",
    landmarks: ['Kala Mandir'],
    nearby: [
      'camac-street',
      'loudon-street',
      'park-street',
      'ho-chi-minh-sarani',
      'lord-sinha-road',
    ],
    faqs: [
      {
        question: 'Can you design for a hobby such as music at home?',
        answer:
          'Yes. We can plan a corner with shelving for instruments or books, better wall and floor finishes, and soft furnishings that reduce echo. Complete soundproofing is not possible in an ordinary flat, so we explain what is realistic during the consultation.',
      },
      {
        question: 'What should we check before work begins in our building?',
        answer:
          'Ask your association about permitted working hours, lift use for materials, and any deposit or notice they require. Rules differ between buildings, and clearing them early avoids delays. We note these points at the site measurement and plan the schedule around them.',
      },
      {
        question:
          'Can older flats here keep their character after a renovation?',
        answer:
          'Yes. We can keep tall doors, windows and verandah features while replacing kitchens, bathrooms and storage. The 3D visualisation shows what stays and what changes, so you can adjust the plan before the itemised estimate is approved.',
      },
    ],
    geo: { lat: 22.549, lng: 88.352 },
  },
  {
    slug: 'ho-chi-minh-sarani',
    name: 'Ho Chi Minh Sarani',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      'Ho Chi Minh Sarani is a short road in the Park Street–Camac Street part of central Kolkata, shared by residential blocks, offices and institutions. The United States Consulate General is on this road.',
    housingStock:
      'Housing is a small share of a largely institutional and office setting. There are a few older apartment blocks, some flats above offices and newer residential buildings on older plots. Some flats may be kept by owners who are away often or let to professionals, so many are lived in only part of the time. Building security and managed access are often stricter than in ordinary neighbourhood lanes.',
    homes: [
      {
        type: 'Older block apartment',
        size: '1,000–1,600 sq ft (2–3 BHK)',
        note: 'Owners generally want a modern refit of bathrooms and kitchen while preserving large rooms.',
      },
      {
        type: 'Newer residential apartment',
        size: '1,400–2,400 sq ft (3–4 BHK)',
        note: 'Buyers often ask for full turnkey interiors with a guest room and a dedicated work space.',
      },
      {
        type: 'Flat kept for visiting family or postings',
        size: '600–1,100 sq ft (1–2 BHK)',
        note: 'Owners want a low-maintenance, welcoming interior that can sit unused for weeks and still look fresh.',
      },
    ],
    briefs: [
      'Furnish a guest-ready flat with a sofa bed, durable finishes and enclosed storage that hides everyday items.',
      'Create a quiet home office with good lighting and sound-reducing detailing for a professional working remotely.',
      'Update tired bathrooms and wiring in an older block flat, preserving the original room proportions.',
      'Fit a compact modular kitchen into a flat used for short stays, easy to clean and simple to maintain.',
    ],
    access:
      'Security around some institutions can affect vehicle movement and parking along the road, and managing bodies in newer buildings tend to require advance booking of lifts and material entry. We submit names and delivery details when asked and plan around the rules each building sets, which we confirm at the site visit.',
    style:
      'Tidy, discreet interiors work best here: neutral colours, hidden storage and a few quality pieces. Because some owners are away for long spells, finishes that resist dust and need little upkeep are practical.',
    landmarks: ['Consulate General of the United States'],
    nearby: [
      'camac-street',
      'shakespeare-sarani',
      'loudon-street',
      'park-street',
      'lord-sinha-road',
    ],
    faqs: [
      {
        question:
          'Our flat is empty for weeks at a time. What finishes suit that?',
        answer:
          'Choose durable, easy-clean surfaces such as laminate and sealed tops, closed cabinets that keep dust out, and good ventilation planning. We discuss how often the flat is used at the consultation and suggest finishes that hold up when left unattended.',
      },
      {
        question: 'Do building security rules affect when work can happen?',
        answer:
          'They can. Many buildings ask for worker lists, passes and fixed hours, and some limit lift use. We ask you to check the rules with your managing body and share them early, so our schedule and delivery slots fit within them.',
      },
      {
        question: 'Can you handle a refit while we live elsewhere?',
        answer:
          'Yes. Many owners are away during work. We agree the design in the 3D visualisation and the itemised estimate, and share progress updates. A key-holder arrangement with your building management is usually needed, which you arrange with them directly.',
      },
    ],
  },
  {
    slug: 'lord-sinha-road',
    name: 'Lord Sinha Road',
    city: 'kolkata',
    zone: 'Central Kolkata',
    summary:
      'Lord Sinha Road is a largely residential road in the Park Street belt of central Kolkata, close to Minto Park. It has older apartment blocks, converted old houses and a few institutions.',
    housingStock:
      'Mid-century apartment blocks, converted old houses and a few newer buildings share this road. Large rooms, long corridors and balconies are common in the older flats, and some stay with the same families for decades. In buildings of this age, ageing plumbing, damp on external walls and old wiring are often the first jobs before any decorative work.',
    homes: [
      {
        type: 'Older apartment block flat',
        size: '1,100–1,800 sq ft (2–3 BHK)',
        note: 'Owners ask for refitted kitchens and bathrooms while keeping large rooms and long corridors usable.',
      },
      {
        type: 'Flat in a converted old house',
        size: '900–1,600 sq ft (2–3 BHK)',
        note: 'Families want hidden new services and storage that respects tall windows and original doors.',
      },
      {
        type: 'Flat in a newer building',
        size: '1,300–2,200 sq ft (3 BHK)',
        note: 'Buyers ask for complete interiors with efficient storage in tighter, more regular layouts.',
      },
    ],
    briefs: [
      'Turn a long corridor into useful storage with full-height cabinets while keeping a clear walkway.',
      'Renew old wiring, plumbing and bathrooms in a mid-century flat before fitting new cabinetry.',
      'Where building rules allow, turn part of a balcony into a reading or plant corner without blocking ventilation.',
      'Rearrange a living and dining space in a 3 BHK so that a family of several generations has room to gather.',
    ],
    access:
      'The road is quieter than neighbouring main roads, but parking is shared with residents and visitors, and larger vehicles may have to wait or stop briefly. Older buildings can have small lifts or only stairs, while newer ones may restrict working hours. We check these points with you and your association before fixing delivery dates.',
    style:
      'Quiet, classic interiors are a natural fit: soft neutrals, timber or timber-look finishes, and slim handles that do not clash with older architecture. Using the long layouts to add concealed storage keeps rooms calm and uncluttered.',
    landmarks: ['Minto Park'],
    nearby: [
      'loudon-street',
      'camac-street',
      'park-street',
      'elgin-road',
      'shakespeare-sarani',
    ],
    faqs: [
      {
        question: 'Our flat has a very long corridor. How can we use it?',
        answer:
          'Corridors can hold full-height cabinets, shoe storage or shelves without making the flat feel narrower, as long as a clear walking width is kept. We measure the passage at the site visit and show options in the 3D visualisation before you decide.',
      },
      {
        question:
          'Should plumbing and wiring be renewed in a mid-century flat?',
        answer:
          'Often yes, if they are old or have been patched repeatedly. It is easier and cheaper to do this before cabinets and tiles go in. We check their condition at the site measurement and list any work as separate lines in the itemised estimate.',
      },
      {
        question: 'Can you work around residents who stay in the flat?',
        answer:
          'We can phase the work room by room so that part of the flat stays usable, although it takes longer than clearing the whole flat. We discuss this during the consultation, and the 45-day delivery period applies from design sign-off for the agreed scope.',
      },
    ],
  },
];
