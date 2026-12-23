import type { NeighbourhoodData } from '../types';

export const SALT_LAKE_NEW_TOWN_NEIGHBOURHOODS: NeighbourhoodData[] = [
  {
    slug: 'salt-lake',
    name: 'Salt Lake (Bidhannagar)',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    summary:
      'Salt Lake, officially Bidhannagar, is a planned township on the eastern edge of Kolkata, laid out in lettered residential blocks and numbered sectors, with wide roads, parks and a long history of plotted family houses.',
    housingStock:
      'The older blocks grew from allotted plots, so you find independent houses of two or three floors, often family-owned across generations, sitting beside newer small apartment buildings that replaced earlier homes. Blocks carry letter codes such as AE, BD and CK, and each has its own feel. Many plots were originally allotted on lease, so ownership papers and building rules are worth checking before any structural change. Flats in these buildings are usually well-proportioned but their wiring and plumbing may be old.',
    homes: [
      {
        type: 'Independent plotted house, ground plus one or two floors',
        size: '1,500–3,000 sq ft across floors (3–5 bedrooms)',
        note: 'Owners usually want one floor redone at a time, with fresh wardrobes, a larger kitchen and rewired lighting, while the family keeps living upstairs.',
      },
      {
        type: 'Small promoter-built apartment block on a former house plot',
        size: '900–1,500 sq ft (2–3 BHK)',
        note: 'Typical briefs call for full turnkey interiors so the flat is ready to move into, with storage built around the pillars and beams of a compact building.',
      },
      {
        type: 'Older government-era flat in a housing block',
        size: '600–1,000 sq ft (1–2 BHK)',
        note: 'Residents often ask for a rethink of the kitchen and bathrooms and for modular storage in rooms that were designed before wardrobes were standard.',
      },
    ],
    briefs: [
      'Converting the ground floor of a family house into a modern kitchen and dining area while the upper floors stay lived in.',
      'Modular wardrobes and a home office for a working couple in a three-bedroom flat in one of the lettered blocks.',
      'Redoing an old pooja room and living room so that a multi-generation household shares one calm, uncluttered space.',
      'Replacing aged bathroom fittings and tiles in a flat where the plumbing runs have not been changed in decades.',
      'Fitted storage and a compact kitchenette for an upper-floor room set aside for a grown child or visiting relatives.',
    ],
    access:
      'Salt Lake roads are generally wide and many blocks allow some street parking, so a tempo can often stop close to the gate. Houses are easy to reach, whereas apartment buildings may have narrow stairs or a small lift, so confirm lift size with your association. Some blocks have local rules on working hours and on dumping debris, and some residents associations ask for advance notice before large deliveries.',
    style:
      'Interiors here tend towards a calm, family-first look: warm wood tones, generous storage and clean lines that suit older family houses. Many owners mix a few inherited pieces with new modular units, so a design that leaves room for them often works well.',
    landmarks: [
      'Salt Lake Stadium',
      'City Centre Salt Lake',
      'Central Park',
      'Karunamoyee bus stand',
    ],
    nearby: [
      'salt-lake-sector-v',
      'ultadanga',
      'phoolbagan',
      'baguiati',
      'salt-lake-sector-i',
    ],
    faqs: [
      {
        question:
          'Can I change the layout of an older independent house in Salt Lake?',
        answer:
          'Interior changes such as new wardrobes, kitchens, false ceilings and bathrooms are usually straightforward. Moving or removing walls is different, because the structure and the plot terms matter. Check your sanction plan and any lease conditions first, and have a structural engineer confirm anything load-bearing before design is finalised.',
      },
      {
        question:
          'How do you handle material delivery to a Salt Lake apartment block?',
        answer:
          'We confirm the lift size, stair width and any delivery timings with your association before the order is made. Long items such as wardrobe panels are cut and finished at our Tangra workshop, so they reach site ready to fit rather than being cut in the building. Smaller lifts may mean items arrive in more trips.',
      },
      {
        question:
          'My Salt Lake flat is old and the walls feel damp in monsoon. Should I do interiors first?',
        answer:
          'Deal with the damp first. Fresh paint and wooden panelling over a leaking wall will fail. We note signs of seepage during the site measurement and suggest repair before interior work. Once the walls are dry and treated, wardrobes and wall units can be fitted on solid ground, and our workmanship warranty covers the fitted work.',
      },
    ],
    geo: { lat: 22.585, lng: 88.4 },
  },
  {
    slug: 'salt-lake-sector-v',
    name: 'Salt Lake Sector V',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    summary:
      'Sector V is the technology and office district at the eastern end of Salt Lake, with IT campuses and a metro station, and a steady need for compact, quickly furnished homes for people who work nearby.',
    housingStock:
      'Sector V itself is mostly offices, so the homes our clients live in sit in the surrounding Salt Lake blocks and nearby apartment complexes. Many flats here are rented, or owned by professionals who work in the Electronics Complex and want a home close to work. Buildings range from older low-rise blocks to newer towers, and tenants commonly change every few years, so owners often care about finishes that wear well and are easy to repaint or repair.',
    homes: [
      {
        type: 'Compact 1 or 2 BHK for a working professional',
        size: '500–900 sq ft (1–2 BHK)',
        note: 'Owners ask for storage-heavy bedrooms, a small work desk and a kitchen that handles quick weekday cooking.',
      },
      {
        type: 'Owner-let flat prepared for tenants',
        size: '700–1,100 sq ft (2 BHK)',
        note: 'Landlords usually want durable laminates, simple wardrobes and finishes that can be wiped clean and touched up between tenants.',
      },
      {
        type: 'Family 3 BHK in a newer apartment tower',
        size: '1,000–1,600 sq ft (3 BHK)',
        note: 'Households relocating for work ask for a full turnkey job so they can move in without managing contractors.',
      },
    ],
    briefs: [
      'A one-bedroom flat for an IT professional, with a fold-away desk, a wardrobe that reaches the ceiling and a compact kitchen.',
      'A landlord refreshing a two-bedroom flat between tenants, using washable surfaces and standard wardrobe sizes.',
      'A couple working from home who need a dedicated study corner without losing the living room.',
      'A fully turnkey three-bedroom handover for a family moving cities for a new job, ready before they arrive.',
      'A bedroom shared by two flatmates, with separate wardrobes and desks and a simple divider for privacy.',
    ],
    access:
      'Roads around the office campuses are busy at the start and end of the working day, so we usually schedule deliveries and site crews outside those peak windows. Apartment complexes often have gate passes and set hours for contractors, and lift booking may be needed on weekends. Please share the society rules early so that work is planned inside them.',
    style:
      'A practical, uncluttered look suits a flat used mostly in the evening: light finishes, closed storage and good task lighting. Owners and tenants in this area often value low-maintenance surfaces over ornament, and clean modular lines keep small rooms feeling open.',
    landmarks: [
      'Sector V metro station',
      'Salt Lake Electronics Complex',
      'Webel More',
    ],
    nearby: ['salt-lake', 'new-town', 'em-bypass'],
    pin: ['700091'],
    faqs: [
      {
        question:
          'I am only renting my flat in Sector V. Is it worth doing full interiors?',
        answer:
          'Tenants usually make smaller changes with the owner’s consent. If you are the owner letting the flat out, interiors with durable laminates and standard wardrobes can make it easier to rent and maintain. Ask for the itemised estimate so that you pay only for the scope you choose, and keep the owner informed.',
      },
      {
        question:
          'Can work be scheduled around my office hours, since nobody is home during the day?',
        answer:
          'Yes, provided your society allows a crew to work in an empty flat, which many do with a gate pass. You can hand over keys or authorise entry in advance, and we share progress updates. Delivery after design sign-off is planned at 45 days, so the schedule can be fitted around your availability.',
      },
      {
        question:
          'Are metro and traffic a problem for site visits to Sector V?',
        answer:
          'The metro station makes it easy for a design team to reach the area without road delays. Material and crew trucks are another matter, since roads near the campuses get crowded at peak hours. We try to schedule site measurement and deliveries outside those periods, and we will confirm the timing with you in advance.',
      },
    ],
    geo: { lat: 22.571, lng: 88.433 },
  },
  {
    slug: 'new-town',
    name: 'New Town',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    summary:
      'New Town is a modern planned township east of Salt Lake, with broad arterial roads, large gated housing complexes, a big eco park and a convention centre, and most of its homes are fairly recent.',
    housingStock:
      'New Town is mostly apartments in gated complexes built since the 2000s, arranged around the township’s action areas. Many are mid-rise or high-rise with lifts and shared amenities such as clubhouses, and flats are often larger than in older parts of the city. Owners often take possession of a bare shell or a basic finish and then furnish it themselves, which makes the area a natural fit for complete turnkey interiors.',
    homes: [
      {
        type: 'Gated-complex 3 BHK',
        size: '1,200–1,800 sq ft (3 BHK)',
        note: 'Buyers collecting a new flat usually ask for the whole home done at once, from wardrobes and kitchen to false ceiling and lighting.',
      },
      {
        type: 'Compact 2 BHK in a mid-rise block',
        size: '800–1,200 sq ft (2 BHK)',
        note: 'Young families want built-in storage and a study corner without crowding the living area.',
      },
      {
        type: 'Large 4 BHK or duplex unit',
        size: '2,000–3,000 sq ft (4 BHK)',
        note: 'Owners with space ask for a planned layout, a proper pooja area and a guest-ready living room.',
      },
    ],
    briefs: [
      'A bare-shell three-bedroom flat finished end to end, including modular kitchen, wardrobes, ceiling and lighting.',
      'A young family wanting a children’s room that can later be turned into a study without replacing the furniture.',
      'A large living and dining space planned for entertaining, with a console, display wall and a TV unit sized to the room.',
      'A pooja unit and shoe storage designed into the entrance of a new flat before furniture arrives.',
      'Balcony seating and storage for a high-rise flat, planned to leave room for plants and for drying clothes.',
    ],
    access:
      'Gated complexes generally have a security gate, a goods lift and set working hours, and some require a refundable deposit or registration before interior work begins. Because New Town is spread out, travelling from our Kolkata base takes planning, so we confirm site visit times in advance. Ask your society office about debris rules and permitted days.',
    style:
      'Open-plan living suits the larger, newer flats here. Light, contemporary schemes with clean lines, hidden storage and good lighting tend to work, and since most buildings are modern, finishes can be bolder without competing with old architecture.',
    landmarks: [
      'Eco Park',
      'Biswa Bangla Gate',
      'City Centre 2',
      'Biswa Bangla Convention Centre',
    ],
    nearby: [
      'rajarhat',
      'salt-lake-sector-v',
      'salt-lake',
      'baguiati',
      'new-town-action-area-iii',
    ],
    pin: ['700156'],
    geo: { lat: 22.58, lng: 88.48 },
    faqs: [
      {
        question:
          'My New Town flat is a bare shell. Can you handle everything from the start?',
        answer:
          'Yes. We take shell flats through design, itemised estimate, 3D visualisation and execution. We measure the site, agree the design, then build and fit modular units made in our workshop. Delivery is 45 days after design sign-off, and modular components and workmanship carry a 10-year warranty.',
      },
      {
        question:
          'Does my complex’s society have to approve the interior work?',
        answer:
          'Most gated complexes in New Town want to be told before work starts, and some ask for a deposit, a list of workers and a debris plan. Rules differ by society, so please check with your office and share them early. We plan crew size and deliveries to fit what the society permits.',
      },
      {
        question:
          'High-rise lifts are small. How are large wardrobes and kitchen units brought up?',
        answer:
          'Most complexes make you book the goods lift and fix a delivery window, so we ask for those details before sending material. Please check the lift’s size and any weekend or evening limits with your society office. We then time each delivery to its slot, so panels move up in one or two planned trips.',
      },
    ],
  },
  {
    slug: 'rajarhat',
    name: 'Rajarhat',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    summary:
      'Rajarhat lies north of New Town, close to the airport side of the city, and mixes new apartment complexes with older village-rooted neighbourhoods that have grown rapidly with the township.',
    housingStock:
      'Rajarhat has two housing layers side by side. There are many apartment complexes and gated projects built over the last two decades, and there are older plots and small buildings in settlements that existed before the township arrived. New flats are often first homes for their buyers, while the older houses are typically owner-built, with later additions and varied construction quality.',
    homes: [
      {
        type: 'First-home 2 or 3 BHK in a new complex',
        size: '750–1,300 sq ft (2–3 BHK)',
        note: 'Buyers ask for a complete move-in package within a budget they can plan, covering kitchen, wardrobes and basic lighting first.',
      },
      {
        type: 'Owner-built independent house',
        size: '1,200–2,500 sq ft across floors',
        note: 'Typical briefs cover a renovation of one or two floors, with new wardrobes, a kitchen and sometimes a refit of bathrooms.',
      },
      {
        type: 'Larger gated-project 3 or 4 BHK',
        size: '1,300–2,000 sq ft (3–4 BHK)',
        note: 'Households ask for a coordinated design across living, bedrooms and a pooja area.',
      },
    ],
    briefs: [
      'A first-time buyer finishing a two-bedroom flat in stages, starting with the kitchen and master wardrobe.',
      'Redesigning a self-built family house floor by floor, keeping the existing structure and updating storage and lighting.',
      'A kitchen and utility area planned around the hob position, a chimney duct and a washing-machine point in a recently handed-over flat.',
      'Two children’s bedrooms with study desks and bunk-style storage, planned so the layout still works as they grow older.',
      'A narrow balcony converted into a small, usable sitting and plant corner that still leaves room to hang washing.',
    ],
    access:
      'Some stretches of Rajarhat are well connected by wide main roads, while older neighbourhoods may have narrower lanes where a large truck cannot reach the door. In these cases, we send material in smaller vehicles or carry it the last distance. Gated complexes have their own gate rules, so check timings with your society.',
    style:
      'Practical, family-oriented interiors work well here. Think of durable finishes, plenty of closed storage and an easy-to-clean kitchen. Owners moving into larger new flats often want a bright, open look, while renovations of older houses benefit from keeping what is sound and updating the rest.',
    landmarks: ['Rajarhat Chowmatha'],
    nearby: ['new-town', 'baguiati', 'vip-road'],
    faqs: [
      {
        question:
          'Can you work on a self-built house in Rajarhat where the walls are not perfectly straight?',
        answer:
          'Yes. Walls in older owner-built houses are often slightly out of line, so we check them with the site measurement and make fitted units to the actual dimensions rather than the drawing. Where walls are uneven, we use panels and fillers to hide gaps and suggest repairs before cabinets go in.',
      },
      {
        question:
          'Narrow lanes lead to my house. Will materials still reach it?',
        answer:
          'In most cases, yes. During the site visit we note the lane width and the nearest point where a truck can stop. From there we use a smaller vehicle or carry the load by hand for the last stretch, and workshop-cut panels are lighter to handle than ready-made furniture.',
      },
      {
        question:
          'Is it better to do the whole flat at once or in stages in a new Rajarhat complex?',
        answer:
          'Doing it all at once avoids repeated dust and disruption, and the design stays coordinated. If budget is tight, start with the kitchen and bedroom wardrobes, which are hardest to add later. We prepare an itemised estimate so you can see each room’s cost and decide what to do first.',
      },
    ],
    geo: { lat: 22.62, lng: 88.46 },
  },
  {
    slug: 'baguiati',
    name: 'Baguiati',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    summary:
      'Baguiati sits along VIP Road between Kestopur and Kaikhali, a busy residential and commercial stretch close to the airport, where older houses and many newer apartment buildings stand together.',
    housingStock:
      'Baguiati grew quickly along the VIP Road corridor, so housing is varied. There are older independent houses in the interior lanes, and a large number of newer apartment buildings, some on the main road and some tucked into smaller streets. Many flats are in mid-sized buildings from the last few decades with lifts, while a few older blocks have no lift. Canals and low-lying pockets in the area can affect ground-floor flats.',
    homes: [
      {
        type: 'Mid-sized apartment in a four to seven storey building',
        size: '800–1,300 sq ft (2–3 BHK)',
        note: 'Owners ask for a practical makeover covering kitchen, wardrobes and a refreshed living room.',
      },
      {
        type: 'Older independent house in an interior lane',
        size: '1,200–2,400 sq ft across floors',
        note: 'Families usually want updated bathrooms, a larger kitchen and storage for a household that has grown over time.',
      },
      {
        type: 'Ground-floor or first-floor flat near a canal or low-lying street',
        size: '600–1,000 sq ft (1–2 BHK)',
        note: 'Owners want materials and layouts that cope with damp, often with raised storage and moisture-resistant boards.',
      },
    ],
    briefs: [
      'A modular kitchen for a flat where the old kitchen was cramped and poorly ventilated.',
      'Moisture-resistant wardrobes and wall panels for a lower-floor flat that has seen damp in earlier monsoons.',
      'A family of five reorganising a three-bedroom flat with better shoe, grocery and clothing storage.',
      'A work-from-home corner planned inside a bedroom, with cable-friendly shelving and a closing panel to hide the desk after hours.',
      'A repainted and re-lit living room in an older house, with the old furniture kept and new TV and storage units added.',
    ],
    access:
      'VIP Road is a busy road with heavy traffic, so we schedule material trucks outside peak hours when possible. Some apartment buildings are close to the road with limited stopping space, and a few interior lanes are narrow. Check whether your building has a lift, and ask about working hours with your association before booking.',
    style:
      'Warm, practical interiors suit homes here. Moisture-conscious material choices matter for lower floors, while upper-floor flats can carry lighter finishes. A design that keeps surfaces easy to wipe and storage closed makes sense in a busy, road-side neighbourhood where dust is a concern.',
    landmarks: ['Kaikhali crossing', 'Baguiati market', 'VIP Road'],
    nearby: ['kestopur', 'vip-road', 'lake-town', 'rajarhat', 'salt-lake'],
    faqs: [
      {
        question:
          'My ground-floor flat in Baguiati gets damp. What materials should I choose?',
        answer:
          'Moisture-resistant boards and proper edge sealing matter most. We suggest raised plinths for wardrobes and keeping wood panels away from walls that show seepage. Fix any leak or rising damp first, since no board stays sound against a wet wall. We note damp signs when we measure the site.',
      },
      {
        question:
          'Traffic on VIP Road is heavy. How do deliveries reach my building?',
        answer:
          'We try to bring material outside the busiest hours and confirm where a truck can stop without blocking the road. Where stopping space is limited, smaller vehicles may be used. Units are cut at our Tangra workshop, so only fitting happens on site, which keeps noise, dust and truck time low.',
      },
      {
        question:
          'Is my older house in an interior lane suitable for modular interiors?',
        answer:
          'Usually, yes. Walls in older houses may not be perfectly square, so we measure carefully and fit units to the real dimensions. Wiring and plumbing in older houses should be checked before cabinets go in. We include electrical and plumbing points in the itemised estimate so nothing is a surprise later.',
      },
    ],
    geo: { lat: 22.615, lng: 88.425 },
  },
  {
    slug: 'lake-town',
    name: 'Lake Town',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    summary:
      'Lake Town is an established residential neighbourhood off VIP Road, laid out in lettered blocks, and known for quiet streets, local markets and a mix of older family houses and newer apartment buildings.',
    housingStock:
      'Lake Town developed as a planned residential area in lettered blocks, with a good number of independent houses built for families decades ago. Many of these have since been replaced by small apartment buildings, often of four or five floors, so a typical street has both. Flats are usually owned by long-term residents or by families who chose the area for its markets and road links. Older buildings may need attention to plumbing and wiring.',
    homes: [
      {
        type: 'Flat in a small apartment building on a former house plot',
        size: '800–1,300 sq ft (2–3 BHK)',
        note: 'Owners often ask for a fresh kitchen and wardrobes, and for storage that suits a building with few common spaces.',
      },
      {
        type: 'Family house of two or three floors',
        size: '1,500–3,000 sq ft across floors',
        note: 'Households ask for floor-by-floor renovation, with updated bathrooms and shared living spaces on the ground floor.',
      },
      {
        type: 'Older low-rise flat without a lift',
        size: '600–1,000 sq ft (1–2 BHK)',
        note: 'Senior residents often ask for easy-reach storage, safe bathrooms and better lighting.',
      },
    ],
    briefs: [
      'A grandparent-friendly bedroom and bathroom with easy-reach storage, brighter lighting and a non-slip floor finish.',
      'Rebuilding the kitchen of an older flat with a modular layout and new points for appliances.',
      'Dividing a large family room on the ground floor of a house into a living area and a study.',
      'Replacing old built-in cupboards in a flat with fitted wardrobes that use the full height of the room.',
      'A compact guest room that also works as a prayer or sewing room.',
    ],
    access:
      'Lake Town blocks have fairly regular streets, but parking is tight in the evenings when residents return, so we plan deliveries during the day. Smaller apartment buildings may have no lift, which means panels are carried up the stairs. Please ask your neighbours or association about noise hours before work starts.',
    style:
      'Understated, comfortable interiors suit this area. Soft wood tones, simple profiles and a calm colour palette work in homes that have been lived in for a long time. Many owners keep familiar furniture and update the fixed parts, such as the kitchen, wardrobes and lighting.',
    landmarks: ['Lake Town Market', 'Bangur Avenue', 'VIP Road'],
    nearby: ['bangur', 'dum-dum-park', 'vip-road', 'kestopur', 'patipukur'],
    faqs: [
      {
        question:
          'My Lake Town building has no lift. Can large furniture still be installed?',
        answer:
          'Yes. We measure the stair width and the landing turns at the site visit, since those decide what can be carried up. Long items are cut into shorter panels that can get around corners, and a large piece such as a sofa may need a different plan. A few extra hands are usually enough.',
      },
      {
        question:
          'Is it sensible to renovate only the kitchen and bathrooms in an older flat?',
        answer:
          'For many homeowners it is a good starting point, since these two areas age fastest and cost the most to fix later. We can plan wardrobes and living areas as a second phase. An itemised estimate separates each room, so you can see what the first phase costs and decide next steps.',
      },
      {
        question:
          'Parking is tight on my street. How do you manage deliveries?',
        answer:
          'We plan deliveries for the daytime, when streets are less crowded, and tell you the time in advance so you can keep the front clear. Large vehicles may stop briefly while panels are carried in. If a neighbour’s car blocks access, a short wait is usually enough, and a smaller vehicle can be used if needed.',
      },
    ],
    geo: { lat: 22.6, lng: 88.41 },
    pin: ['700089'],
  },
  {
    slug: 'kestopur',
    name: 'Kestopur',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    summary:
      'Kestopur lies along the northern stretch of VIP Road, beside the Kestopur canal and next to Prafullakanan, and is a growing residential area of apartment buildings and older houses close to Salt Lake.',
    housingStock:
      'Kestopur mixes older houses on family plots with newer apartment buildings, many built in the last couple of decades near the canal and along the main road. The canal and low-lying parts can bring damp and waterlogging in heavy rain, so ground-floor and lower-floor homes need extra care. Some families here have moved from older parts of the city in search of more space, though building quality varies from one project to another.',
    homes: [
      {
        type: 'Mid-sized flat in a newer apartment building',
        size: '800–1,350 sq ft (2–3 BHK)',
        note: 'Buyers collecting keys ask for a full interior with a modular kitchen and fitted wardrobes, often moving in soon after handover.',
      },
      {
        type: 'Older family house near the canal side',
        size: '1,200–2,400 sq ft across floors',
        note: 'Expect requests for damp-aware materials, updated bathrooms and storage rebuilt for a larger family.',
      },
      {
        type: 'Smaller apartment in an older building',
        size: '550–900 sq ft (1–2 BHK)',
        note: 'Owners ask for compact storage and a better kitchen layout in small rooms.',
      },
    ],
    briefs: [
      'A newly handed-over flat finished with moisture-aware boards and a ventilated modular kitchen.',
      'A family house near the canal being refitted with raised wardrobes and sealed bathroom surfaces.',
      'Storage for a household that has moved from a larger house and needs to fit belongings into a smaller flat.',
      'A TV wall and display unit planned around the electrical points that already exist in the flat.',
      'A shared bedroom for two children with two desks, bunk storage and room to play.',
    ],
    access:
      'Kestopur’s main road is busy, and some lanes that reach older houses are narrow. During heavy rain, low-lying streets can get waterlogged, which may delay deliveries, so we keep a little slack in the schedule in monsoon. Ask your building about lifts, parking space for a delivery vehicle and any rules on working hours.',
    style:
      'Practical, moisture-aware interiors suit Kestopur. Water-resistant boards for kitchens, bathrooms and lower floors, light colours and simple fitted storage keep homes comfortable. Newer flats can take a more contemporary look, while family houses are better served by durable, easy-care finishes.',
    landmarks: ['Kestopur canal', 'Prafullakanan', 'VIP Road'],
    nearby: ['baguiati', 'lake-town', 'vip-road', 'salt-lake'],
    faqs: [
      {
        question:
          'Waterlogging is common near the Kestopur canal. Does it affect interior work?',
        answer:
          'It can, mainly for ground-floor homes. Look for boards with sealed edges, keep wardrobe bases lifted off the floor and keep timber off the lowest part of the wall. After heavy rain, flooded streets can delay deliveries, so we plan with some slack. Upper-floor flats are far less affected, though kitchens and bathrooms still need water-resistant materials.',
      },
      {
        question:
          'Do you handle newly handed-over flats in Kestopur apartment buildings?',
        answer:
          'Yes. We take up newly handed-over flats in Kestopur apartment buildings. We measure, prepare the design and estimate, then produce modular units at our workshop and fit them on site. Delivery is within 45 days after design sign-off. Please check with your building about move-in or work permissions before the crew arrives.',
      },
      {
        question:
          'My family moved from a larger house. How can we fit everything in a smaller flat?',
        answer:
          'Start by listing what you want to keep. We then plan full-height wardrobes, loft storage, under-bed drawers and a kitchen that uses corners well. Compact flats rely on closed storage, so we design that first and add display space only where it will not crowd the room.',
      },
    ],
    geo: { lat: 22.605, lng: 88.42 },
  },
  {
    slug: 'vip-road',
    name: 'VIP Road',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    summary:
      'VIP Road is the long arterial road linking the city with the airport, lined by apartment buildings and housing complexes, and it forms a busy residential corridor on the northeast side of Kolkata.',
    housingStock:
      'Homes along VIP Road are mostly apartments, from older mid-rise blocks to newer towers built in the last two decades, with some independent houses in the lanes behind the main road. Because the corridor passes through several localities, flats differ in age and quality from one stretch to another. Many buyers choose it for road and airport access, and many flats are owned by working families who value that access.',
    homes: [
      {
        type: 'Flat in a newer tower beside the main road',
        size: '900–1,600 sq ft (2–3 BHK)',
        note: 'Expect requests for a complete turnkey job with a modular kitchen, fitted wardrobes and a ceiling design for the living area.',
      },
      {
        type: 'Older mid-rise apartment',
        size: '650–1,100 sq ft (2 BHK)',
        note: 'Residents ask for a better kitchen, new bathroom fittings and storage that suits the older room proportions.',
      },
      {
        type: 'Flat on a lower floor facing the road',
        size: '600–1,000 sq ft (1–2 BHK)',
        note: 'Owners ask for sealed windows, closed storage and easy-clean surfaces.',
      },
    ],
    briefs: [
      'Sound-aware bedrooms for a flat facing the road, with thicker curtains and wardrobes placed against the noisy wall.',
      'A dust-conscious home with closed storage, easy-to-clean surfaces and a window design that reduces cleaning.',
      'A frequent flyer’s flat with space for luggage, a quick-access wardrobe and a low-maintenance kitchen.',
      'A full-height wardrobe wall and study desk for a bedroom in a compact tower flat.',
      'A bedroom for someone who sleeps by day after night shifts, laid out on the quieter side of the flat with blackout curtains.',
    ],
    access:
      'VIP Road is a heavily used road, so trucks cannot stop on the main carriageway for long. We plan deliveries for off-peak times and use a side road or the building entrance where one is available. Towers usually have security desks and goods lifts with booking rules. Share your building’s contractor policy early so that the crew can follow it.',
    style:
      'Homes facing the road benefit from calm, enclosed interiors. Closed storage, wall-to-wall wardrobes and soft lighting help the flat feel quiet, while light-coloured finishes keep rooms bright. In towers, a contemporary look matches the architecture, and tidy, uncluttered lines suit busy households.',
    landmarks: [
      'Netaji Subhas Chandra Bose International Airport',
      'Kaikhali crossing',
    ],
    nearby: ['baguiati', 'lake-town', 'kestopur', 'ultadanga', 'patipukur'],
    faqs: [
      {
        question:
          'My flat faces VIP Road. Can interiors help with noise and dust?',
        answer:
          'They can reduce it, though they cannot remove it. Closed storage keeps dust off belongings, wardrobes along the road-facing wall add a buffer, and heavier curtains help. Window sealing and glass choice make a bigger difference to noise, and those depend on your building. We can advise on layout during the site measurement.',
      },
      {
        question:
          'How do trucks deliver to buildings that face the busy main road?',
        answer:
          'We avoid stopping on the main carriageway. Deliveries are timed for quieter hours and routed through the building’s approved entrance or a side road, depending on the layout. Because units are made in our workshop, the number of trips is limited. Your building’s security desk may ask for names in advance.',
      },
      {
        question:
          'How is dust controlled while work is going on in a road-facing flat?',
        answer:
          'Units are cut and finished at our Tangra workshop, so most dust-making work happens off site and only fitting is done in the flat. We suggest covering furniture and keeping windows closed while the crew works. Some drilling and edge trimming still happens on site, so a little dust is normal.',
      },
    ],
    geo: { lat: 22.62, lng: 88.43 },
  },
];
