import type { NeighbourhoodData } from '../types';

export const NORTH_NEIGHBOURHOODS: NeighbourhoodData[] = [
  {
    slug: 'dum-dum',
    name: 'Dum Dum',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Dum Dum sits in the north-east of Kolkata, close to the city airport and a busy railway junction. It is a long-settled, densely built area where old houses and newer apartment blocks share the same lanes.',
    housingStock:
      'Much of Dum Dum was built up over several decades, so a single street can hold a family house from the mid-twentieth century, a small cooperative block and a recent apartment building. Many older houses were extended upward as families grew, which means uneven floor levels and wiring that has been added to over the years. Ownership is mostly by individual families, with a good number of flat owners in smaller, privately managed buildings.',
    homes: [
      {
        type: 'Old family house, extended upward',
        size: '1,200–2,000 sq ft across floors (3–4 bedrooms)',
        note: 'Owners usually want one floor made liveable and modern while the rest of the house stays as it is.',
      },
      {
        type: 'Small apartment block flat',
        size: '700–1,100 sq ft (2–3 BHK)',
        note: 'Buyers of these flats tend to ask for full-height storage and a kitchen that fits a compact footprint.',
      },
      {
        type: 'Newer mid-rise apartment',
        size: '850–1,300 sq ft (2–3 BHK)',
        note: 'People ask us to finish an almost bare flat, usually starting with the kitchen and wardrobes.',
      },
    ],
    briefs: [
      'Rewiring and concealed conduit for an older house before any false ceiling or panelling goes in, so the new finish is not cut open later.',
      'A full-height wardrobe wall for a 2BHK where the bedroom is too narrow for a swing-door unit and sliding shutters are the better fit.',
      'Dust-resistant closed storage in rooms facing the main road, where open shelves collect grime quickly.',
      'Separate work-from-home corner for a family member who commutes by train on some days and works from home on others.',
    ],
    access:
      'Many Dum Dum lanes are narrow, and long boards or a full wardrobe carcass may need to be carried by hand from the main road. Smaller buildings often have no lift, so upper-floor delivery means a staircase carry. Parking for a delivery vehicle is frequently limited to the roadside, so we plan drop-off times with you and your neighbours in advance. Check your building or society for any working-hour rules.',
    style:
      'A practical, family-oriented look suits Dum Dum: warm wood tones, light walls and storage that hides everyday clutter. Slim profiles help in compact rooms, while older houses can keep some character, such as a restored window or a patterned floor patch, beside new joinery.',
    landmarks: [
      'Dum Dum Junction station',
      'Netaji Subhas Chandra Bose International Airport',
      'Motijheel',
    ],
    nearby: ['dum-dum-park', 'nagerbazar', 'bangur', 'sinthee', 'lake-town'],
    faqs: [
      {
        question:
          'Can you work inside an older Dum Dum house that has been extended several times?',
        answer:
          'Yes, and we start by measuring every room because floor levels and wall lines often differ between the original house and later additions. We also check the wiring and any damp patches before fixing joinery, so the new work is not built over a problem you would only find later.',
      },
      {
        question:
          'Aircraft noise is a concern near Dum Dum. Does that affect interiors?',
        answer:
          'Noise depends on which way your windows face and how well they seal. An interior can only soften it, so we usually put storage and soft furnishings on the noisiest wall and suggest you ask a window specialist about sealing. Silence cannot be promised.',
      },
      {
        question:
          'How is material delivered to a flat in a lane without a lift?',
        answer:
          'We confirm the building access during site measurement and plan accordingly. Boards and shutters are cut in our Tangra workshop and brought in manageable parts, then carried up the stairs and assembled inside. Tell us early if your lane restricts vehicles so we can pick a suitable delivery time.',
      },
    ],
    geo: { lat: 22.622, lng: 88.393 },
  },
  {
    slug: 'dum-dum-park',
    name: 'Dum Dum Park',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Dum Dum Park is a mostly residential pocket in north Kolkata, not far from Jessore Road and the airport side of the city. Its quieter internal roads set it apart from the busier crossings nearby.',
    housingStock:
      'The area is made up largely of independent houses on individual plots, many of them built a few decades ago and rebuilt or extended since. Alongside them are small apartment buildings that replaced older homes, usually a few storeys high. Many residents are long-time owner-occupiers, so interior work here is often a renovation of a house the family knows well rather than a first fit-out.',
    homes: [
      {
        type: 'Independent house on its own plot',
        size: '1,500–2,500 sq ft across floors (3–4 bedrooms)',
        note: 'Families usually ask us to refresh the ground-floor living area and rework bedrooms upstairs.',
      },
      {
        type: 'Builder-floor or small apartment',
        size: '800–1,300 sq ft (2–3 BHK)',
        note: 'New owners often want a complete package covering kitchen, wardrobes and a TV unit in one go.',
      },
    ],
    briefs: [
      'Ground-floor living room refresh in an independent house, with a new TV wall, a display shelf and better lighting layers.',
      'Modular kitchen replacing a decades-old counter, keeping an existing window and exhaust position so the plumbing does not change.',
      'Bedroom for a retired parent on the ground floor, with low-height storage and a clear path to the bathroom.',
      'A study room for a student, with a desk wall, overhead storage and a window seat for reading.',
    ],
    access:
      'Roads inside the neighbourhood are usually wide enough for a small delivery vehicle, but this varies by lane, and some streets get crowded at school and office hours. Independent houses rarely have lifts, so stairs are the usual route to upper floors. Small apartment blocks may or may not have one. We confirm access at the site visit and schedule deliveries outside busy times.',
    style:
      'Calm, family-friendly interiors work well here: lighter timber finishes, simple panelling and good natural light. Because many homes are owner-occupied for years, durable materials and clear storage matter more than decorative trends.',
    landmarks: ['Jessore Road', 'VIP Road'],
    nearby: ['dum-dum', 'bangur', 'lake-town', 'nagerbazar', 'vip-road'],
    faqs: [
      {
        question:
          'We live in an independent house and only want the ground floor redone. Is that possible?',
        answer:
          'Yes. We can scope work to one floor or even a single room. During site measurement we note where work on that floor may touch shared elements, such as the staircase or plumbing stacks, and mention them in the itemised estimate so you know what is and is not covered.',
      },
      {
        question: 'Will a kitchen renovation need us to move out of the house?',
        answer:
          'Often not for the whole period. A kitchen can be cut and finished at our workshop first, which shortens the on-site stage, though demolition, plumbing and tiling still make the room unusable for a while. We discuss a realistic plan at consultation so you can arrange meals elsewhere.',
      },
      {
        question:
          'Does rain or waterlogging in nearby streets affect interior work?',
        answer:
          'Heavy monsoon days can slow deliveries on any Kolkata street, so we avoid scheduling bulky material drop-offs for forecast heavy rain. For ground-floor joinery we suggest a raised plinth, because humidity and damp from the floor are the main risks to wood.',
      },
    ],
    geo: { lat: 22.615, lng: 88.405 },
  },
  {
    slug: 'shyambazar',
    name: 'Shyambazar',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Shyambazar is one of the old hearts of north Kolkata, centred on its well-known five-point crossing. Narrow lanes of old homes surround a busy commercial junction that links much of the northern city.',
    housingStock:
      'This is among the oldest residential parts of the city. Streets around the crossing hold large family houses, some more than a century old, with courtyards, thick masonry walls and high ceilings. Many have been divided among branches of a family or converted into flats. Alongside them are mid-century apartment buildings and a few newer ones built on rebuilt plots. Ownership is often shared, which affects how renovation decisions are made.',
    homes: [
      {
        type: 'Divided old family house',
        size: '600–1,200 sq ft per portion (2–3 rooms)',
        note: 'Owners want a modern kitchen and bathroom fitted into a layout of old rooms without damaging the structure.',
      },
      {
        type: 'Mid-century apartment',
        size: '700–1,100 sq ft (2–3 BHK)',
        note: 'Residents ask us to rework cramped layouts and add storage where original cupboards were minimal.',
      },
      {
        type: 'Rebuilt small apartment block',
        size: '650–1,000 sq ft (2 BHK)',
        note: 'New flats need fitted wardrobes and a kitchen that makes the most of a small floor plate.',
      },
    ],
    briefs: [
      'Fitting a modular kitchen into an old room with thick walls, where the position of the chimney and drain matters.',
      'Tall, slim wardrobes designed to use the extra ceiling height typical of old houses, with loft storage above.',
      'Keeping a restored red-oxide or mosaic floor visible while adding contemporary furniture and lighting around it.',
      'A bathroom update in an older building where pipes run through shared walls and waterproofing must be done carefully.',
    ],
    access:
      'Lanes around the crossing are narrow and busy, and a delivery vehicle may have to stop on the main road with materials carried the rest of the way. Older houses seldom have lifts and may have steep, narrow staircases, so bulky units are brought in as flat parts. Because ownership may be shared among relatives, we recommend that all decision makers see the estimate first.',
    style:
      'Respecting the building works well here. Warm teak-toned wood, cane accents, restored floors and open ventilation sit comfortably beside clean modern joinery, so the home feels updated without erasing its history.',
    landmarks: [
      'Shyambazar five-point crossing',
      'Netaji Subhas Chandra Bose statue at the crossing',
      'Shyambazar metro station',
    ],
    nearby: ['sinthee', 'baranagar', 'ultadanga', 'maniktala'],
    faqs: [
      {
        question:
          'Our house is more than a hundred years old. Can modular furniture be fitted?',
        answer:
          'Yes, with careful measurement. Old walls are often uneven and not perfectly square, so we measure carefully and make fitting allowances in the design. Any change to load-bearing walls or the structure should be reviewed by a structural engineer first.',
      },
      {
        question:
          'Several family members own the house together. Who needs to approve the work?',
        answer:
          'That is for the owners to settle, but it helps to agree first. We give an itemised estimate that can be shared with everyone, and we keep scope and finishes clearly recorded so no one is surprised later. Changes after design sign-off may affect the 45-day delivery timeline.',
      },
      {
        question:
          'Can you work around the traffic and crowds near the Shyambazar crossing?',
        answer:
          'We plan deliveries for quieter hours and unload quickly, since the roads here can get congested. Smaller panels and flat-packed parts are easier to bring in through busy streets. Please tell us your lane and landmark at the site visit so we can plan the vehicle and route.',
      },
    ],
    geo: { lat: 22.601, lng: 88.373 },
  },
  {
    slug: 'baranagar',
    name: 'Baranagar',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Baranagar is a riverside locality on the northern edge of the city, stretched along Barrackpore Trunk Road near the Ganga. It has a long history and a mix of old family homes, shops and modest apartments.',
    housingStock:
      'Housing here ranges from very old family homes near the river to later low-rise buildings that filled in along the main road and its side lanes. Being near the Ganga, some ground floors may have a history of damp, and older masonry can hold moisture for long periods. Many flats are in small buildings of three or four storeys, and how they are managed varies from one building to the next. Many residents own their homes.',
    homes: [
      {
        type: 'Old house near the river',
        size: '800–1,500 sq ft across floors (2–3 bedrooms)',
        note: 'Owners ask us first about damp, and then about opening up small rooms to let in more light.',
      },
      {
        type: 'Low-rise apartment',
        size: '650–1,000 sq ft (2 BHK)',
        note: 'Flat owners want practical, space-saving wardrobes and a kitchen with enough storage for a joint family.',
      },
    ],
    briefs: [
      'Moisture-resistant joinery on ground-floor and external walls, using treated boards and sealed edges so cupboards do not swell.',
      'A compact kitchen for a flat where the old one was a narrow corridor, rebuilt to take a hob, sink and tall storage.',
      'Pooja room built into a niche, with a ventilated back panel and space for lamps and a small cabinet below.',
      'A multipurpose living area that can seat guests for festivals and double as a children’s study space on weekdays.',
    ],
    access:
      'Barrackpore Trunk Road is busy and side lanes inside Baranagar can be tight, so a delivery vehicle often stops on the main road. Many older buildings have no lift. If you live close to the river, tell us about any past water entry or damp so we can check walls and plan protective finishes before fixing anything permanent.',
    style:
      'Understated, practical interiors suit Baranagar. Light colours help rooms with limited sunlight, and moisture-tolerant materials matter more here than ornate detailing. Simple, well-ventilated storage with easy-to-clean surfaces keeps homes comfortable through the humid months.',
    landmarks: ['Barrackpore Trunk Road', 'Baranagar Math'],
    nearby: ['sinthee', 'shyambazar', 'belgharia', 'nagerbazar'],
    faqs: [
      {
        question:
          'We are close to the river and the ground floor gets damp. What do you recommend?',
        answer:
          'Deal with the cause first. Seepage is a waterproofing job, so have a specialist inspect it before any joinery is fixed. Once the wall is dry, we suggest moisture-resistant boards, edge sealing and gaps behind cupboards, and we avoid fixing wood directly to a wall that still holds water.',
      },
      {
        question:
          'Is it practical to renovate a small flat in an older building here?',
        answer:
          'Yes, small flats are well suited to fitted storage. During site measurement we look at ceiling height, window positions and the condition of pipes. The estimate lists the work item by item, so you can decide what to do now and what to leave for later.',
      },
      {
        question:
          'How do you handle delivery when the road outside is heavily trafficked?',
        answer:
          'We choose a delivery window outside the busiest hours and keep the vehicle stopped only as long as unloading takes. Because joinery is prepared in advance, what arrives is largely ready to assemble, which keeps time on a busy street short.',
      },
    ],
    geo: { lat: 22.64, lng: 88.372 },
  },
  {
    slug: 'belgharia',
    name: 'Belgharia',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Belgharia lies in the far north of Kolkata along B.T. Road, where the city meets its northern suburbs. It has a railway station, a long expressway link and a growing number of apartment buildings beside older homes.',
    housingStock:
      'Belgharia blends older individual houses, built in stages by families, with newer apartment buildings on former plots and open land. Plots can be larger than in the older central lanes, though this varies, and some newer buildings come with a lift and parking. Newer flats often arrive close to bare, so a complete home fit-out is a common request.',
    homes: [
      {
        type: 'Independent house on a larger plot',
        size: '1,400–2,400 sq ft across floors (3–4 bedrooms)',
        note: 'Owners ask for a full redo of one or two floors, sometimes adding a small separate flat for relatives.',
      },
      {
        type: 'Newer apartment building flat',
        size: '850–1,350 sq ft (2–3 BHK)',
        note: 'First-time buyers usually need kitchen, wardrobes, TV unit and a few key furniture pieces in one package.',
      },
      {
        type: 'Older low-rise flat',
        size: '650–950 sq ft (2 BHK)',
        note: 'Owners ask us to replace dated cupboards and rework the kitchen without touching plumbing stacks.',
      },
    ],
    briefs: [
      'Complete fit-out of a newly handed-over flat with bare walls, starting with kitchen, wardrobes and electrical points.',
      'Top-floor flat with a roof above, where we suggest light-coloured ceilings and tests for heat or leakage before laying false ceilings.',
      'A guest room that becomes a home office, with a fold-away bed or sofa-cum-bed and wall-mounted desk.',
      'Open-plan kitchen and dining space with a breakfast counter, replacing a closed old kitchen.',
    ],
    access:
      'Newer buildings in Belgharia more often have a lift and basement or open parking, but you should confirm whether your society permits deliveries in the lift and at what hours. Older lanes are narrower. The distance from central Kolkata means we plan site visits and deliveries as a single trip where we can, so please keep access arrangements ready on the day.',
    style:
      'Clean, contemporary interiors fit Belgharia’s newer apartments, with neutral walls, wood-look finishes and well-planned lighting. In independent houses, a simple modern look with generous storage is easier to live with than elaborate design.',
    landmarks: [
      'Belgharia railway station',
      'Belgharia Expressway',
      'B.T. Road',
    ],
    nearby: ['baranagar', 'sinthee', 'nagerbazar', 'dum-dum'],
    faqs: [
      {
        question:
          'We have just taken possession of a bare flat. Where should we begin?',
        answer:
          'Start with a free consultation and site measurement. We record the layout, point out where electrical and plumbing positions may limit design choices, and then prepare a 3D visualisation and itemised estimate. After design sign-off, delivery is planned within 45 days.',
      },
      {
        question:
          'Is it a problem that Belgharia is far from your Tangra workshop?',
        answer:
          'Not for the work. Tangra is where joinery is made, and the finished parts travel to your home. The distance does mean we plan site visits and deliveries in advance, and traffic on B.T. Road can vary, so we agree timings with you ahead of each visit.',
      },
      {
        question:
          'Our society has a lift but limits working hours. How is that handled?',
        answer:
          'Ask your society office for the rules on hours, lift use and any deposit before work begins. We then arrange deliveries and installation within those hours. Since much of the joinery is prepared in advance, what arrives on site is largely ready to assemble.',
      },
    ],
    geo: { lat: 22.636, lng: 88.382 },
  },
  {
    slug: 'sinthee',
    name: 'Sinthee',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Sinthee is a densely settled north Kolkata locality around the Sinthee More crossing on B.T. Road. It sits between Shyambazar and Baranagar and is known for its crowded but well-connected main road.',
    housingStock:
      'Sinthee has a mix of older single-family houses on small plots and mid-sized apartment buildings put up along the main road and inner lanes. Plots are often narrow, so buildings tend to run tall and slim, with shared walls on one or both sides. Several older houses were converted into flats once the family split. Some flats are rented out, so tenants and owners can both influence what gets done.',
    homes: [
      {
        type: 'Narrow-plot house, several floors',
        size: '600–1,000 sq ft per floor',
        note: 'Owners usually renovate a floor at a time and need joinery that suits long, narrow rooms.',
      },
      {
        type: 'Apartment on the main road side',
        size: '700–1,100 sq ft (2–3 BHK)',
        note: 'Residents ask for noise-softening finishes and storage that does not use up floor area.',
      },
    ],
    briefs: [
      'Long, narrow living room, planned with a slim sofa wall, a wall-hung TV unit and a dining spot at the far end.',
      'Soft furnishing and wardrobe placement to reduce street noise in a bedroom that faces B.T. Road.',
      'Kitchen redone in a rented-out flat for a landlord who wants durable, easy-to-clean surfaces and standard fittings.',
      'Loft storage and under-bed drawers to free floor space in a flat where each room is small.',
    ],
    access:
      'Many Sinthee plots are narrow, and houses share walls, so access for large pieces can be tight and staircases steep. Main-road buildings may be easy to reach but have little space for a vehicle to wait. We confirm stair width and turning space at the site visit and may bring items in as separate parts. Check with neighbours if work will cause noise on shared walls.',
    style:
      'Light finishes, mirrors and slim profiles help narrow rooms feel less cramped. Furniture with built-in storage works better here than free-standing pieces, and a restrained colour scheme keeps small spaces calm even on a noisy main road.',
    landmarks: ['Sinthee More crossing', 'B.T. Road'],
    nearby: ['baranagar', 'shyambazar', 'belgharia', 'nagerbazar'],
    faqs: [
      {
        question:
          'Our house is on a very narrow plot. Can full-size furniture be made for it?',
        answer:
          'We design furniture to the room as measured, rather than choosing standard sizes. Narrow rooms often work best with slim, wall-hung or built-in pieces. We check stair width and door size at site measurement to be sure everything can be carried in.',
      },
      {
        question:
          'Is a rented flat worth renovating, and can work be done quickly?',
        answer:
          'Many owners do refresh rented flats, often limiting work to the kitchen and wardrobes. Because most parts are made in advance at our workshop, much of what arrives on site is ready to assemble. We will quote only for the items you choose, so you can keep the scope tight.',
      },
      {
        question:
          'Can you reduce traffic noise inside a flat facing B.T. Road?',
        answer:
          'We cannot remove traffic noise, but we can plan the bedroom layout so the bed sits away from the road-facing wall, with storage as a buffer. Window sealing makes the larger difference and is best checked with a window specialist.',
      },
    ],
    geo: { lat: 22.627, lng: 88.375 },
  },
  {
    slug: 'bangur',
    name: 'Bangur',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Bangur is a planned residential area in north Kolkata, best known for Bangur Avenue and its lettered blocks. Straighter roads and a calmer pace separate it from the busier crossings around it.',
    housingStock:
      'Bangur Avenue was laid out in blocks with regular plots, so many homes are independent houses or small low-rise apartment buildings on similarly sized sites, built over the past several decades. The regular grid gives a neat feel, though individual buildings have been altered, extended or rebuilt by their owners. Many residents are long-time owner-occupiers, and some homes have been handed down within families.',
    homes: [
      {
        type: 'Independent house on a regular plot',
        size: '1,500–2,600 sq ft across floors (3–4 bedrooms)',
        note: 'Owners often ask for a whole-house refresh, from modular kitchen to bedroom wardrobes and a pooja unit.',
      },
      {
        type: 'Low-rise apartment',
        size: '850–1,350 sq ft (2–3 BHK)',
        note: 'Flat owners ask for storage-led layouts and a kitchen that can handle daily cooking for a family.',
      },
    ],
    briefs: [
      'Whole-floor renovation of a long-owned house, with new wardrobes, a modular kitchen and a bathroom updated to current fittings.',
      'Dining and living area opened up by replacing a heavy partition with a light, glass-fronted display unit.',
      'Terrace-level room converted into a home office or hobby room, with attention to heat and rain protection.',
      'Staircase landing turned into a small reading or storage nook in a multi-floor family house.',
    ],
    access:
      'Streets within Bangur’s blocks are generally more regular than in the older north Kolkata lanes, which helps a delivery vehicle get close. Parking space varies by lane and building, and many independent houses have narrow stairs and no lift. Apartment blocks may or may not have one. We confirm all this at the site visit.',
    style:
      'A refined, understated style suits Bangur: neutral palettes, quality timber tones and clean lines. Owners who are updating older family homes often keep a few heirloom pieces, and we design joinery to sit around them instead of competing with them.',
    landmarks: ['Bangur Avenue', 'VIP Road'],
    nearby: ['lake-town', 'dum-dum-park', 'kestopur', 'vip-road', 'nagerbazar'],
    faqs: [
      {
        question:
          'We want to keep a few old pieces of furniture. Can the design work around them?',
        answer:
          'Yes. Tell us which pieces are staying, and we measure them during site visit so new wardrobes and shelving fit around them. A 3D visualisation shows how old and new sit together before you approve anything, which helps you spot clashes early.',
      },
      {
        question:
          'Our house was built decades ago. Do we need to worry about wiring or plumbing?',
        answer:
          'Often yes, and it is better to check before finishing. We can note visible issues at site measurement, but a licensed electrician or plumber should inspect old circuits and pipes. Settling these first avoids opening new panelling or ceilings afterwards.',
      },
      {
        question:
          'Does a house in Bangur need any permission for interior work?',
        answer:
          'Interior joinery generally does not, but structural changes, adding floors, or altering external walls can. Rules differ by building and municipality, so check with your local body or architect. If you live in an apartment building, ask the owners’ association about its renovation rules before work starts.',
      },
    ],
  },
  {
    slug: 'nagerbazar',
    name: 'Nagerbazar',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Nagerbazar is a busy junction area in north Kolkata, where Jessore Road meets nearby roads a short distance from Dum Dum Junction and beside Dum Dum Park. Shops, transport and homes share a compact, active neighbourhood.',
    housingStock:
      'Ground floors on the main roads are often shops with homes above, while inner lanes hold family houses and small apartment buildings. Plot sizes are modest and many buildings have been rebuilt or raised by a floor or two over time. Flats tend to be compact, and many buildings share a stair or entrance.',
    homes: [
      {
        type: 'Flat above a shop or office',
        size: '600–900 sq ft (2 BHK)',
        note: 'Owners ask for sound-conscious bedrooms and practical kitchens that fit a tight layout.',
      },
      {
        type: 'Family house in an inner lane',
        size: '900–1,600 sq ft across floors (2–3 bedrooms)',
        note: 'Families usually want a fresh kitchen and bedroom storage without major structural changes.',
      },
      {
        type: 'Small apartment block flat',
        size: '650–1,000 sq ft (2 BHK)',
        note: 'Residents ask us to maximise storage in small rooms with a clear, uncluttered finish.',
      },
    ],
    briefs: [
      'A 2BHK above a busy road with bedroom wardrobes placed to buffer noise and a kitchen planned to keep smells out of living areas.',
      'Compact home office in a corner of the living room using a fold-down desk and closed storage.',
      'Replacing an old built-in cupboard with a slimmer wardrobe that gives back some floor space in a small bedroom.',
      'Easy-clean kitchen and bathroom finishes for a flat that sees heavy daily use by a large household.',
    ],
    access:
      'Roads around the junction are congested for much of the day, and a vehicle may only be able to stop briefly. Buildings above shops usually reach upper floors by a shared stair, often without a lift. We plan deliveries for a quiet time of day and bring in boards and units as manageable parts. Please confirm with shop owners below if shared entrances will be blocked.',
    style:
      'Compact flats here do best with simple lines, light colours and storage built into walls. Choose finishes that wipe clean easily, since traffic dust finds its way indoors, and keep layouts open enough that small rooms do not feel crowded.',
    landmarks: ['Nagerbazar crossing', 'Jessore Road'],
    nearby: ['dum-dum', 'dum-dum-park', 'baranagar', 'sinthee', 'bangur'],
    faqs: [
      {
        question:
          'Our flat is above a shop and the road is noisy. What helps indoors?',
        answer:
          'Interiors can reduce noise but cannot remove it. Placing wardrobes against the road-side wall, adding padded headboards and heavier curtains, and fitting well-sealed windows all help. We can plan the layout so bedrooms are farthest from the road where your plan allows.',
      },
      {
        question: 'How do you deal with delivery at a busy junction?',
        answer:
          'We schedule delivery for a quieter hour and unload quickly. Items arrive largely ready to assemble, so they can be carried in as separate parts. If your building has a shared stair, tell us early so we can coordinate with neighbours.',
      },
      {
        question: 'Does dust from the road affect cabinets and finishes?',
        answer:
          'Dust gets into most Kolkata homes near busy roads. Closed shutters, soft-close doors and finishes that wipe clean reduce the effort of keeping things tidy. Open shelving collects dust fastest, so we suggest using it sparingly, mainly for items you handle often.',
      },
    ],
    geo: { lat: 22.62, lng: 88.4 },
  },
  {
    slug: 'ultadanga',
    name: 'Ultadanga',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Ultadanga is a major crossroads locality in north-east Kolkata, where several main roads meet and VIP Road begins. Dense housing surrounds a busy market and transport hub.',
    housingStock:
      'Ultadanga has older family houses along inner lanes and a good number of mid-rise apartment buildings. Many flats are close to the main roads, so noise, traffic dust and limited parking are everyday realities. Some low-lying pockets may see water-logging in heavy monsoon, which affects ground floors more than upper levels; ask your building about its history. Both owner-occupiers and tenants are common.',
    homes: [
      {
        type: 'Mid-rise apartment near the main road',
        size: '650–1,050 sq ft (2–3 BHK)',
        note: 'Residents ask for quiet bedrooms and easy-clean kitchens, and for storage that suits modest room sizes.',
      },
      {
        type: 'Older family house in an inner lane',
        size: '900–1,500 sq ft across floors (2–3 bedrooms)',
        note: 'Owners tend to update the kitchen and bathrooms first, then work through bedrooms.',
      },
    ],
    briefs: [
      'Ground-floor flat in a low-lying lane, with cupboards raised off the floor and finishes that tolerate damp.',
      'Kitchen update for a household that cooks daily, with strong ventilation, a chimney and wall cabinets that survive humid air.',
      'Wardrobe and study wall combined in a small bedroom for a student sharing a flat with family.',
      'Compact dining nook with a drop-leaf table that can be folded away when space is needed.',
    ],
    access:
      'Traffic around the Ultadanga crossing is heavy for much of the day, and roadside stopping is brief. Many buildings have a shared staircase and may lack a lift. Where lanes flood in heavy rain, deliveries are best planned for dry days. We check access, stair width and floor level during the site visit and plan around them.',
    style:
      'Durable, moisture-tolerant finishes and uncluttered layouts work best. Light wall colours and good lighting help rooms in crowded buildings feel open, and wall-mounted or raised furniture is easier to live with where floors occasionally get wet.',
    landmarks: ['Ultadanga crossing', 'VIP Road', 'Ultadanga Main Road'],
    nearby: [
      'kankurgachi',
      'maniktala',
      'shyambazar',
      'vip-road',
      'phoolbagan',
    ],
    faqs: [
      {
        question:
          'Our lane floods in heavy monsoon. Is ground-floor joinery a risk?',
        answer:
          'It can be. We would lead with raising units on legs or a plinth so floor-level water stays away from the carcass, and keep anything valuable on higher shelves. We cannot prevent flooding, so ask your building about its drainage history and choose finishes that tolerate damp.',
      },
      {
        question: 'Can you finish work quickly if we are living in the flat?',
        answer:
          'Occupied-home work is possible, but it needs planning. Because joinery is made in advance at the workshop, much of the work arriving on site is ready to assemble. We suggest sequencing rooms one at a time so you keep a usable kitchen and bedroom.',
      },
      {
        question:
          'Is it a problem to bring furniture into a flat near a busy crossing?',
        answer:
          'It takes some planning rather than being a problem. We agree a delivery time outside the busiest hours, carry units up in pieces, and confirm any shared staircase rules with neighbours. Tell us the nearest landmark and floor so we can route the vehicle properly.',
      },
    ],
    geo: { lat: 22.601, lng: 88.39 },
  },
  {
    slug: 'kankurgachi',
    name: 'Kankurgachi',
    city: 'kolkata',
    zone: 'North Kolkata',
    summary:
      'Kankurgachi is a compact locality in the north-east of central Kolkata, between Maniktala, Phoolbagan and the EM Bypass side. It is known for its busy crossing and a dense mix of apartments and older homes.',
    housingStock:
      'Kankurgachi has seen a lot of apartment construction over recent decades, much of it replacing older houses on small plots, so many buildings are mid-rise and relatively young. Older homes survive in the inner lanes. Because the area sits close to EM Bypass and central Kolkata, it attracts working households and young families who want a shorter commute, and flats tend to be on the smaller side.',
    homes: [
      {
        type: 'Mid-rise apartment, newer building',
        size: '700–1,100 sq ft (2–3 BHK)',
        note: 'Working couples ask for a complete package with efficient storage and a compact, practical kitchen.',
      },
      {
        type: 'Older house in an inner lane',
        size: '800–1,400 sq ft across floors (2–3 bedrooms)',
        note: 'Owners want one floor modernised while keeping the family’s existing structure and character.',
      },
      {
        type: 'Small 1BHK or compact 2BHK',
        size: '450–700 sq ft (1–2 BHK)',
        note: 'Smaller households look for multifunction furniture and well-planned storage in limited space.',
      },
    ],
    briefs: [
      'Space-saving 2BHK plan for a working couple, with a sofa-cum-bed in the second room and a wall-mounted desk.',
      'Full modular kitchen in a compact flat, using tall units, pull-out storage and a small breakfast counter.',
      'A bedroom wardrobe that reaches ceiling height, with lofts above for suitcases and seasonal items.',
      'Practical entrance area with shoe storage, a mirror and a small bench for a flat with no separate foyer.',
    ],
    access:
      'Roads around the crossing are busy, and parking for a delivery vehicle is limited. Newer apartment buildings often have a lift, though some societies restrict lift use for materials or set working hours, so check your rules. Older inner-lane houses may have narrow stairs. We confirm access during the site measurement and plan parts accordingly.',
    style:
      'Smart, modern interiors suit Kankurgachi’s working households: neutral tones, hidden storage and furniture that does more than one job. Lighter finishes and a consistent material palette help small flats feel larger and easier to maintain.',
    landmarks: ['Kankurgachi crossing', 'EM Bypass'],
    nearby: ['phoolbagan', 'maniktala', 'ultadanga', 'beliaghata', 'em-bypass'],
    faqs: [
      {
        question:
          'Our flat is small. How can we get enough storage without crowding it?',
        answer:
          'Use height and built-in units. Ceiling-height wardrobes with lofts, under-bed drawers, and tall kitchen units put unused vertical space to work. We measure ceiling height and room corners at the site visit and show the plan in 3D so you can judge how it feels before approving.',
      },
      {
        question:
          'Our society limits working hours and lift use. Will that delay the project?',
        answer:
          'It may affect scheduling, so share the rules with us early. Joinery is made and finished in our Tangra workshop, so the noisy work on site is limited mostly to installation. We plan deliveries within the permitted hours and the 45-day delivery period starts after design sign-off.',
      },
      {
        question: 'Is Kankurgachi easy to reach for site visits?',
        answer:
          'It is roughly a few kilometres from our Tangra office and workshop, though traffic around the crossing varies a lot through the day. We agree a visit time with you, and ask for a nearby landmark and your building’s entry rules so the visit runs smoothly.',
      },
    ],
    geo: { lat: 22.575, lng: 88.396 },
  },
];
