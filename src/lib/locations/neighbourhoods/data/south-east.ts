import type { NeighbourhoodData } from '../types';

/** South-East Kolkata: the Kasba to Narendrapur belt. Barisha and Parnasree sit in the Behala belt and are tagged South Kolkata. */
export const SOUTH_EAST_NEIGHBOURHOODS: NeighbourhoodData[] = [
  {
    slug: 'kasba',
    name: 'Kasba',
    city: 'kolkata',
    zone: 'South-East Kolkata',
    summary:
      'Kasba lies on the south-eastern side of the city, between Gariahat and the Eastern Metropolitan Bypass. Rajdanga Main Road and Kasba Rathtala anchor a busy area of old neighbourhood lanes and new apartment blocks.',
    housingStock:
      'Kasba grew from an older settlement, so narrow lanes of self-built houses sit close to newer apartment buildings along the bigger roads. Some families have owned the same house for decades and added floors over time, while builders have replaced smaller plots with mid-rise blocks. Because plots differ so much, two neighbouring homes can have very different wiring, plumbing and ceiling heights.',
    homes: [
      {
        type: 'Self-built family house floor',
        size: '700–1,300 sq ft (2–3 BHK)',
        note: 'Owners often want one floor refitted for a married son or daughter while the older floors stay as they are.',
      },
      {
        type: 'Mid-rise builder-floor apartment',
        size: '850–1,350 sq ft (2–3 BHK)',
        note: 'A full modular kitchen, wardrobes in every bedroom and a compact work corner usually top the list.',
      },
      {
        type: 'Newer apartment complex flat',
        size: '1,100–1,800 sq ft (3 BHK)',
        note: 'A proper pooja unit and a false ceiling in the living room are usually on the list.',
      },
    ],
    briefs: [
      'Rebuild a cramped kitchen in a house floor so a cooking counter, tall storage and a small breakfast ledge fit without moving walls.',
      'Turn a spare room into a work-from-home study with shelves and a fold-away bed for visiting relatives.',
      'Replace old, bulky wooden almirahs with floor-to-ceiling wardrobes in a 2 BHK where every square foot counts.',
      'Redo a bathroom in a house floor that has patchy waterproofing from earlier extensions before new tiles go on.',
    ],
    access:
      'Lanes off the main roads can be narrow, and a panel truck may have to stop on the main road while materials are carried in by hand. Smaller buildings often have no lift, so carrying distance and stair width matter for long boards. Ask your neighbours or society about working hours and parking before we fix delivery dates.',
    style:
      'Homes here are lived in by several generations, so practical, easy-to-clean finishes with plenty of closed storage work well. Light laminates, simple handles and a clear place for a pooja shelf suit most families more than heavily detailed panelling.',
    landmarks: ['Acropolis Mall', 'Kasba Rathtala', 'Rajdanga Main Road'],
    nearby: ['dhakuria', 'mukundapur', 'anandapur', 'bosepukur', 'kalikapur'],
    faqs: [
      {
        question:
          'My Kasba house has had floors added over the years. Can you still plan a clean interior?',
        answer:
          'Usually yes. At the site measurement we check wall alignment, ceiling heights and where old and new construction meet, because these often differ floor to floor. We then plan joinery to fit what is really there, instead of assuming square rooms. Structural questions stay with your own engineer.',
      },
      {
        question: 'Can materials reach a flat down a narrow lane in Kasba?',
        answer:
          'Often with some planning. Boards are cut and finished at our Tangra workshop, so only assembly happens on site. If a large vehicle cannot enter the lane, we use smaller vehicles or carry parts the last stretch by hand. Lane width and any gate timings are worth noting before our first visit.',
      },
      {
        question:
          'How do you manage damp walls in older Kasba homes before fitting wardrobes?',
        answer:
          'Seepage is one of the first things we check at the site measurement, especially on external walls and near bathrooms. Where damp is present we advise fixing the source and waterproofing first, then using moisture-resistant boards and leaving a small gap behind wardrobes. Fitting good cabinets over a wet wall only hides the problem for a while.',
      },
    ],
    geo: { lat: 22.515, lng: 88.393 },
    pin: ['700107'],
  },
  {
    slug: 'mukundapur',
    name: 'Mukundapur',
    city: 'kolkata',
    zone: 'South-East Kolkata',
    summary:
      'Mukundapur sits beside the Eastern Metropolitan Bypass in the south-east of the city, with Medica Superspecialty Hospital as a well-known marker. Housing runs from older colony houses to newer apartment blocks near the main road.',
    housingStock:
      'Housing here is a layered mix. Inside the colonies, you find two and three-storey houses built by families over several decades, while the areas closer to the Bypass have newer apartment buildings of varying height. Some owners are moving into a flat for the first time, so briefs range from a basic kitchen-and-wardrobe fit-out to a complete interior. Because of this mixture, flats range from compact two-bedroom homes to fairly generous three-bedroom layouts with balconies.',
    homes: [
      {
        type: 'Colony house floor',
        size: '800–1,400 sq ft (2–3 BHK)',
        note: 'Families usually want kitchen and bathroom upgrades while keeping the wider layout the house already has.',
      },
      {
        type: 'Bypass-side apartment',
        size: '900–1,500 sq ft (2–3 BHK)',
        note: 'A complete modular scheme is often wanted, timed to the handover date.',
      },
      {
        type: 'Small two-bedroom flat for a young family',
        size: '650–950 sq ft (2 BHK)',
        note: 'These buyers want beds with storage, a slim wardrobe and a dining table that folds away.',
      },
    ],
    briefs: [
      'Fit a complete interior in a freshly handed-over 3 BHK, from false ceiling to wardrobes, planned as one scheme before the family moves in.',
      'Create a quiet study corner in the living room of a 2 BHK for a student preparing for exams.',
      'Add a wide balcony storage unit and a washing-machine cabinet in a flat where utility space is tight.',
      'Upgrade a colony house kitchen with a chimney, tall pantry units and proper exhaust ducting out through the outer wall.',
    ],
    access:
      'Roads inside the colonies can be narrow, while apartment blocks near the Bypass often have lifts and security desks. Many new buildings require material entry through a service lift or a time slot, and some do not allow loading after evening. Check the society office for rules and fix delivery times with them before dates are locked.',
    style:
      'A bright, uncluttered look suits flats like these, where the aim is a calm home for a working household. Pale wood tones, matt finishes and a few warm accents keep the rooms restful. Modular units with soft-close fittings suit these layouts better than heavily carved pieces.',
    landmarks: [
      'Medica Superspecialty Hospital',
      'Eastern Metropolitan Bypass',
    ],
    nearby: ['kasba', 'anandapur', 'santoshpur', 'em-bypass', 'garia'],
    faqs: [
      {
        question:
          'I have just got possession of a flat near the Bypass in Mukundapur. Where do we start?',
        answer:
          'Start with a free consultation and a site measurement. We note room sizes, window positions and plumbing points, then prepare an itemised estimate and a 3D visualisation. Once you sign off the design, delivery is within 45 days, so it helps to book the measurement before you finalise furniture or appliance choices.',
      },
      {
        question:
          'Will my building allow carpenters and heavy panels into the flat?',
        answer:
          'Most apartment societies allow interior work with limits on hours, noise and lift use. Since each society sets its own terms, we ask you to confirm them with the society office before work begins. Panels reach the flat already cut from our Tangra workshop, so on-site work is mostly assembly and finishing.',
      },
      {
        question:
          'Should I choose a different layout for a smaller 2 BHK in Mukundapur?',
        answer:
          'Smaller flats do better with storage built into the structure of the room, such as beds with drawers, full-height wardrobes and wall-mounted units. We usually suggest keeping the living area open and hiding clutter behind closed shutters. The measurement visit shows what is practical for your exact layout.',
      },
    ],
    geo: { lat: 22.499, lng: 88.396 },
    pin: ['700099'],
  },
  {
    slug: 'santoshpur',
    name: 'Santoshpur',
    city: 'kolkata',
    zone: 'South-East Kolkata',
    summary:
      'Santoshpur lies in the south-east of the city, beyond Jadavpur and close to Mukundapur and Garia. It is a dense residential area of lanes, self-built homes and a growing number of small apartment buildings. Jadavpur University is a short way north-west.',
    housingStock:
      'Santoshpur is a lived-in residential area where many homes are self-built houses that families have extended upward as their needs grew. Alongside them, small builders have put up apartment buildings of three to six floors on divided plots. Some owners live in the house and some let out floors. Wiring and plumbing in older houses can reflect several rounds of additions rather than one original plan.',
    homes: [
      {
        type: 'Self-built house with added floors',
        size: '600–1,200 sq ft (2–3 BHK)',
        note: 'Owners often want a floor reworked for a growing family, with better storage and a fresh bathroom.',
      },
      {
        type: 'Small builder apartment',
        size: '700–1,100 sq ft (2 BHK)',
        note: 'Budget-conscious modular kitchens and wardrobes, built to last, are the usual starting point.',
      },
      {
        type: 'Rented flat taken for long stays',
        size: '500–900 sq ft (1–2 BHK)',
        note: 'Tenants ask for simple fitted storage, whereas landlords ask for durable surfaces that survive years of use.',
      },
    ],
    briefs: [
      'Redesign a kitchen with sunlight from only one narrow window so it feels brighter, using light surfaces and under-cabinet lighting.',
      'Fit full-height wardrobes into an alcove of an older house floor where the walls are not straight.',
      'Provide a children’s bedroom with bunk beds and a study table for a family of four in a 2 BHK.',
      'Redo flooring and skirting in a house floor where earlier additions left uneven levels between rooms.',
    ],
    access:
      'Many lanes in this area are narrow, and cars may be parked along the edge, so a delivery vehicle may have to wait or unload at the main road. Small apartment buildings often have no lift, meaning each board has to go up the stairs. We measure stair width at the site visit and plan board sizes to match.',
    style:
      'Practical, space-saving design works best in Santoshpur homes. Light colours, mirrors and slim handles make smaller rooms feel larger, while sturdy laminates stand up to heavy daily use. A single feature wall in the living room adds character without crowding the space.',
    landmarks: ['Jadavpur University', 'Eastern Metropolitan Bypass'],
    nearby: ['jadavpur', 'mukundapur', 'garia', 'survey-park', 'golf-green'],
    faqs: [
      {
        question:
          'My Santoshpur house has uneven walls and floors. Does that affect modular furniture?',
        answer:
          'It can, which is why we measure each wall and floor level on site instead of working from a drawing. Joinery is cut to match the real room, and small gaps are covered with trims and fillers. Large level differences are better fixed with screed or plaster before any units are fitted.',
      },
      {
        question:
          'There is no lift in my building. How are long panels carried up?',
        answer:
          'We check the staircase width and turns at the measurement visit, then plan panel sizes that can be carried by hand. Where a very long unit will not fit, it is made in sections and joined in the room. Your floor number helps us plan the carrying team and the number of trips.',
      },
      {
        question:
          'Can you work within a modest budget for a small 2 BHK in Santoshpur?',
        answer:
          'Yes. The itemised estimate lists every item, so you can see where the cost goes and choose what to do now or later. A common approach is to do the kitchen, wardrobes and bathroom first, then add decorative work afterwards. We use branded materials and cover workmanship with a 10-year warranty.',
      },
    ],
    geo: { lat: 22.481, lng: 88.385 },
  },
  {
    slug: 'baghajatin',
    name: 'Baghajatin',
    city: 'kolkata',
    zone: 'South-East Kolkata',
    summary:
      'Baghajatin is a long-settled residential neighbourhood in the south of the city, named after the freedom fighter Bagha Jatin. It sits between Jadavpur and Garia, with a railway station and a mix of colony houses and flats.',
    housingStock:
      'Baghajatin grew from a post-Partition colony, and many of its first houses have since been extended upward or rebuilt. You now find old two-storey houses with timber doors next to newer apartment buildings of about four to six floors. Families often hold a house across generations, and a ground floor may be let out while the upper floors stay in the family.',
    homes: [
      {
        type: 'Colony house, rebuilt or extended',
        size: '800–1,500 sq ft (2–3 BHK)',
        note: 'Families ask for a fresh kitchen, bathroom and wardrobe plan while keeping the family pooja space central.',
      },
      {
        type: 'Newer apartment on a divided plot',
        size: '850–1,300 sq ft (2–3 BHK)',
        note: 'Storage for a joint family is often the first thing on the list.',
      },
      {
        type: 'Older upper-floor flat in a small building',
        size: '600–950 sq ft (2 BHK)',
        note: 'Owners usually ask for a careful refit, starting with wiring, waterproofing and kitchen.',
      },
    ],
    briefs: [
      'Convert two small rooms in an older colony house into one larger bedroom with fitted wardrobes, after checking which walls can be removed.',
      'Bring a dark kitchen into line with modern needs by adding an exhaust, tall storage and easy-to-clean counters.',
      'Provide a dining area with a storage-backed bench for a family of five who share meals together every evening.',
      'Create a rooftop-access staircase landing with a shoe cabinet and a small sit-out so the area is no longer wasted.',
    ],
    access:
      'The colony lanes follow a grid but remain fairly tight in places, and cars are often parked on both sides. Delivery vehicles may have to stop short and carry boards the last stretch. Buildings of three to four floors frequently have no lift. Check with your neighbours about timing so work does not clash with exams or pujas.',
    style:
      'A warm, family-oriented look fits Baghajatin well. Teak-toned laminates, simple lines and a plain shoe-and-bag unit by the door feel natural here. Where older features like timber doors survive, they can be kept and paired with plain modern cabinets.',
    landmarks: ['Baghajatin Railway Station', 'Jadavpur University'],
    nearby: ['jadavpur', 'patuli', 'garia', 'santoshpur', 'survey-park'],
    faqs: [
      {
        question:
          'Can you remove a wall in my old Baghajatin house to make a larger room?',
        answer:
          'Only after checking whether the wall carries load. At the measurement visit we note the wall type and advise you to confirm with a structural engineer before anything is removed. If the wall turns out to be a simple partition, we plan the new room around it, and any plaster and flooring repairs can be listed in the itemised estimate.',
      },
      {
        question:
          'Will interior work disturb neighbours in a close-packed colony?',
        answer:
          'Some noise is unavoidable, but because panels are cut at our workshop in Tangra, work in the room is mainly fitting. We suggest telling neighbours your start date, avoiding festival and exam periods, and keeping work to sensible hours. A short call to the local club or society can help avoid friction.',
      },
      {
        question:
          'How do you deal with old wiring and plumbing in Baghajatin houses?',
        answer:
          'We look at exposed wiring, switchboards and pipe runs at the site measurement. If they look worn, we advise replacing them before cabinets and tiles go in, since fixing them later means opening finished work. Electrical and plumbing upgrades can be listed as separate lines in the itemised estimate.',
      },
    ],
    geo: { lat: 22.49, lng: 88.372 },
    pin: ['700032'],
  },
  {
    slug: 'patuli',
    name: 'Patuli',
    city: 'kolkata',
    zone: 'South-East Kolkata',
    summary:
      'Patuli is a planned residential township in the south-east of the city, beside the Eastern Metropolitan Bypass and not far from Garia. Its regular plots, apartment complexes and wider lanes set it apart from the older neighbourhoods further north.',
    housingStock:
      'Patuli is largely a planned residential township, so housing consists of regularly laid-out plots with houses and a growing number of apartment buildings. Compared with older parts of the city, buildings tend to be newer and the lanes slightly wider. Some flats are lived in by their owners and some are let out, so briefs differ from one flat to the next. Several complexes share common facilities such as security desks, parking areas and a lift.',
    homes: [
      {
        type: 'Township apartment',
        size: '850–1,450 sq ft (2–3 BHK)',
        note: 'Where owners are still in a rented home, the fit-out is often planned to finish before the move.',
      },
      {
        type: 'Plot-built independent house floor',
        size: '1,000–1,800 sq ft (3 BHK)',
        note: 'Families want a more generous kitchen and a dining area that can seat guests.',
      },
      {
        type: 'Compact investment flat',
        size: '550–850 sq ft (1–2 BHK)',
        note: 'Owners who let their flats want simple fitted wardrobes and a kitchen that stays tidy.',
      },
    ],
    briefs: [
      'Furnish a bare 3 BHK in a township with a modular kitchen, wardrobes and a TV unit, all planned in one scheme.',
      'Design a balcony nook that works as a reading corner with storage under the seat.',
      'Add a utility cabinet next to the kitchen for a washing machine, mop storage and cleaning supplies.',
      'Make a children’s room that can grow, with a bed, study desk and shelves that change as the child gets older.',
    ],
    access:
      'Roads in the planned parts are generally wider than in older neighbourhoods, though lorries still need a spot to stop. Complexes often have gate passes, lift padding rules and set working hours, so register the vehicle and crew names with the security desk first. Ask the society whether a service lift is available for long boards.',
    style:
      'Newer layouts in Patuli suit a clean, open look with light colours and smooth finishes. Good lighting, slim handles and a neutral base with one accent colour keep a flat calm. Because many buildings share a similar plan, small details such as handles or wall panels help a home feel personal.',
    landmarks: ['Eastern Metropolitan Bypass', 'Patuli Township'],
    nearby: ['baghajatin', 'garia', 'em-bypass', 'mukundapur', 'narendrapur'],
    faqs: [
      {
        question:
          'Does my Patuli complex need permission before interior work starts?',
        answer:
          'Most complexes ask owners to inform the society, share the contractor details and follow set working hours. Some also ask for a deposit or lift protection. Each society sets its own terms, so please check with your society office. We can share our work schedule so the society can approve it quickly.',
      },
      {
        question:
          'Our flat is in a larger township. Can the work be done before we move in?',
        answer:
          'Yes, and that is the easiest way to do it. After the site measurement and design sign-off, delivery is within 45 days, so you can plan the move around that. An empty flat means fewer worries about dust and noise, and the whole home can be fitted out in one planned stretch.',
      },
      {
        question: 'Is waterlogging a concern for interiors in Patuli?',
        answer:
          'It depends on the exact plot and floor. Ground floors in low-lying lanes may see water entering during heavy rain, so we advise raised plinths on cabinets and moisture-resistant boards. Upper floors are less exposed. Ask your neighbours about past monsoons and mention what you hear when we come to measure.',
      },
    ],
    geo: { lat: 22.47, lng: 88.395 },
    pin: ['700094'],
  },
  {
    slug: 'narendrapur',
    name: 'Narendrapur',
    city: 'kolkata',
    zone: 'South-East Kolkata',
    summary:
      'Narendrapur lies on the southern fringe of the city, beyond Garia along the Sonarpur side. The Ramakrishna Mission Residential College and a railway station give it a quieter, greener feel than the inner south.',
    housingStock:
      'Narendrapur is a suburban area where independent houses on generous plots sit alongside new low-rise apartment buildings and some gated complexes. Plots are usually larger than in the inner city, and many homes have a garden, a courtyard or a rooftop terrace. Newer buildings are generally taller than the old houses around them.',
    homes: [
      {
        type: 'Independent house with garden',
        size: '1,500–2,800 sq ft (3–4 BHK)',
        note: 'Owners often want whole-house interiors, including a larger kitchen, a guest room and storage for a joint family.',
      },
      {
        type: 'Low-rise apartment',
        size: '900–1,500 sq ft (2–3 BHK)',
        note: 'Balconies and open views shape where seating and storage go.',
      },
      {
        type: 'Gated-complex flat',
        size: '1,100–1,700 sq ft (3 BHK)',
        note: 'Owners usually want a ready-to-move scheme with matching wardrobes and living room furniture.',
      },
    ],
    briefs: [
      'Plan a whole-house interior for a new independent home, with kitchen, wardrobes, pooja room and a guest bedroom.',
      'Make a large living and dining space feel connected using one consistent palette and a low partition unit.',
      'Fit a store room with open shelves for garden tools, festival items and bulk groceries.',
      'Add built-in seating around a bay window or veranda so the view is part of the room.',
    ],
    access:
      'Narendrapur is farther from the centre, so material trips take longer and are best planned in one batch. Roads on the main stretch are usually wider, while inner lanes can be narrow or rough in places. Detached houses may allow easier unloading, but apartment buildings may limit lift use. We confirm travel time for the site visit and crew schedule early.',
    style:
      'Open, airy interiors suit the greener surroundings. Natural wood tones, cane or woven accents and large windows left uncovered keep the connection to the outdoors. A calm, simple palette works well with larger rooms, and soft, warm lighting suits the evening.',
    landmarks: [
      'Ramakrishna Mission Residential College',
      'Narendrapur Railway Station',
    ],
    nearby: ['garia', 'patuli', 'baghajatin'],
    faqs: [
      {
        question: 'Do you take up projects as far out as Narendrapur?',
        answer:
          'Yes, we take up projects here. Our head office and workshop are in Tangra, so for a distant site we try to group visits and deliveries to cut down on trips. The process is the same: free consultation, site measurement, itemised estimate, 3D visualisation, then delivery within 45 days of design sign-off.',
      },
      {
        question:
          'How should I plan interiors for a house with a garden or open terrace?',
        answer:
          'Think about how the indoor and outdoor spaces connect. Doors that open onto the garden need floor finishes that cope with some dirt, and terrace-facing rooms need good shading. We discuss these points during the site measurement and choose materials that suit the exposure of each room.',
      },
      {
        question: 'Is damp a worry in houses near open ground in Narendrapur?',
        answer:
          'It can be, especially on ground floors and on walls facing open ground where rain hits directly. Rain can soak plaster, so we inspect skirting and window edges before any wardrobe goes in. We advise sealing any damp first, and we use moisture-resistant boards and ventilated backs in exposed areas.',
      },
    ],
    geo: { lat: 22.436, lng: 88.404 },
    pin: ['700103'],
  },
  {
    slug: 'anandapur',
    name: 'Anandapur',
    city: 'kolkata',
    zone: 'South-East Kolkata',
    summary:
      'Anandapur is a residential area on the eastern side of the Bypass in south-east Kolkata, close to Mukundapur and Kasba. It has grown from a quieter locality into an area of apartment blocks, with busy roads and shops nearby.',
    housingStock:
      'Anandapur has changed quickly. Alongside older self-built houses you now find apartment buildings of varying height, some on plots where a single house once stood. Newer blocks tend to cluster along the bigger roads, while the lanes behind keep a more neighbourhood feel. Some flats are lived in by their owners and some are let out. Finish can differ from one builder to the next, so surfaces and fittings are worth checking before new work starts.',
    homes: [
      {
        type: 'Newer apartment on the main road side',
        size: '850–1,500 sq ft (2–3 BHK)',
        note: 'Possession is usually followed quickly by a request for a ready-to-live-in scheme.',
      },
      {
        type: 'Older self-built house floor',
        size: '700–1,300 sq ft (2–3 BHK)',
        note: 'Owners want smarter storage and a modern kitchen without changing the structure.',
      },
      {
        type: 'Two-bedroom flat for a working couple',
        size: '650–950 sq ft (2 BHK)',
        note: 'Couples ask for a home office corner, a neat entry cabinet and a kitchen that handles quick weekday cooking.',
      },
    ],
    briefs: [
      'Set up a compact home office in a bedroom corner of a 2 BHK, with a desk, shelves and cable management.',
      'Replace a builder-fitted kitchen with a larger layout that has a hob, chimney and deep drawers for everyday vessels.',
      'Add a shoe cabinet and key unit at the entrance of a flat that opens straight into the living room.',
      'Correct poorly finished bathroom walls and ceilings before new fittings, since builder finishes can be uneven.',
    ],
    access:
      'The roads near the Bypass are busy, so a delivery vehicle may need a specific time of day to avoid the heaviest traffic. Newer buildings usually have lifts and a security desk, while older lane houses may not. Confirm society rules and working hours first. Inner lanes can narrow suddenly, so we check the route before the first delivery.',
    style:
      'A tidy, modern look with a practical bent suits many Anandapur homes. Matt laminates, concealed storage and well-planned lighting help smaller flats feel bigger. Where an apartment has a balcony, a pair of plants and a simple bench add comfort without cost.',
    landmarks: [
      'Eastern Metropolitan Bypass',
      'Medica Superspecialty Hospital',
    ],
    nearby: ['kasba', 'mukundapur', 'em-bypass', 'santoshpur'],
    faqs: [
      {
        question:
          'The builder finish in my Anandapur flat is uneven. Can you fit units over it?',
        answer:
          'We can, after checking the walls and floor at the site measurement. Minor unevenness is handled with packers, trims and fillers while joinery is fitted. If walls are badly out of line or damp, we advise repairing them first, since fitting units over a problem usually shows up again later.',
      },
      {
        question:
          'Bypass traffic is heavy near me. How do you schedule deliveries?',
        answer:
          'We try to pick delivery windows outside the peak hours and tell you the expected arrival time ahead. Panels are made at our Tangra workshop, so deliveries can be planned as one trip rather than many small ones. Please share any gate restrictions or lift timings so the trip is not wasted.',
      },
      {
        question:
          'Should I do a home office when my flat only has two bedrooms?',
        answer:
          'Yes, a small one works well. A wall-mounted desk, shelves above and a closing cabinet can sit in a bedroom corner or in the living room. We show the placement in the 3D visualisation, so you can judge the space before anything is built and decide if it suits your routine.',
      },
    ],
    geo: { lat: 22.503, lng: 88.4 },
  },
  {
    slug: 'barisha',
    name: 'Barisha',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Barisha lies on the south-western side of the city in the Behala belt, towards Joka. It is reached from Diamond Harbour Road and sits among older neighbourhoods and growing residential pockets.',
    housingStock:
      'Barisha is an old settlement that has filled up with houses over time. You see traditional family homes, some with a courtyard or a pond nearby, next to newer apartment buildings that have replaced older plots. Parts of the area can be low-lying, so ground-floor conditions may vary from lane to lane. Many families have lived here for generations, and homes are often shared by relatives.',
    homes: [
      {
        type: 'Traditional family house',
        size: '1,000–2,000 sq ft (3–4 BHK)',
        note: 'Families want to refresh rooms one at a time, with a larger kitchen and more storage for a big household.',
      },
      {
        type: 'Newer apartment building flat',
        size: '800–1,300 sq ft (2–3 BHK)',
        note: 'A complete modular scheme in moisture-resistant materials is a sensible choice for the lower floors.',
      },
      {
        type: 'Upper-floor flat in a small block',
        size: '650–1,000 sq ft (2 BHK)',
        note: 'A simple, durable refit that makes the most of limited space suits these flats.',
      },
    ],
    briefs: [
      'Raise cabinet bases and use moisture-resistant boards in a ground-floor kitchen where water could collect in heavy rain.',
      'Create separate storage for each family member in a shared house, with labelled wardrobes and a common trunk area.',
      'Fit a long dining table with bench seating in a house where large family gatherings happen often.',
      'Replace worn floors and skirting in a family house after treating the damp that caused them to fail.',
    ],
    access:
      'Lanes in older pockets can be tight, and some may be low-lying, so vehicles may struggle during monsoon rain. Plan delivery for dry days where possible. Flats in newer buildings may have lifts, but older blocks usually do not. We check the route and the stair width during the site visit, and we ask you to confirm any local restrictions.',
    style:
      'A grounded, practical style with durable finishes fits family homes here. Warm wood shades, easy-clean surfaces and generous closed storage serve large households. Keep the lower portions of cabinets in moisture-resistant materials and leave a little ventilation behind them.',
    landmarks: ['Diamond Harbour Road', 'Behala Chowrasta'],
    nearby: ['behala', 'parnasree', 'thakurpukur', 'joka'],
    faqs: [
      {
        question:
          'Water collects in my Barisha lane during heavy rain. How does that affect interiors?',
        answer:
          'On ground floors it matters. We advise raised cabinet plinths, moisture-resistant boards, and sealed edges on lower shutters, while leaving electrical points higher on the wall. Upper floors are usually unaffected. If water has entered before, let us know when we come to measure so the plan can reflect it.',
      },
      {
        question:
          'We live in a joint family house in Barisha. Can you plan storage for everyone?',
        answer:
          'Yes. At the consultation we ask who lives in each room and what each person needs to store, then plan wardrobes, shelves and a common area to match. The itemised estimate can be broken down room by room, so you can complete the work in stages if the household prefers that.',
      },
      {
        question:
          'Is it practical to do interiors in a Barisha house while the family lives there?',
        answer:
          'It is possible but needs care. Work can be planned room by room so the household keeps some rooms in use, and furniture can be covered to limit dust. Panels are cut at our Tangra workshop, so the noisy part happens away from your home.',
      },
    ],
    geo: { lat: 22.472, lng: 88.31 },
  },
  {
    slug: 'parnasree',
    name: 'Parnasree',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Parnasree, often called Parnasree Pally, is a long-established residential neighbourhood in the Behala area on the south-west side of the city. It is known for its planned lanes, community clubs and Durga Puja celebrations.',
    housingStock:
      'Parnasree Pally was laid out as a residential colony, so many of its houses stand on regular plots in organised lanes. Over time, single-storey and two-storey houses have been extended or replaced by small apartment buildings. Many homes have been lived in for years, so renovation is often of an existing home rather than a new purchase.',
    homes: [
      {
        type: 'Colony house, extended',
        size: '900–1,800 sq ft (2–4 BHK)',
        note: 'Owners often ask for a fresh kitchen, new bathrooms and wardrobes while keeping the family’s familiar room layout.',
      },
      {
        type: 'Small apartment on a family plot',
        size: '800–1,300 sq ft (2–3 BHK)',
        note: 'Some of these flats pass to the next generation, who may want a modern fit-out before they move in.',
      },
      {
        type: 'Older flat for downsizing',
        size: '600–950 sq ft (1–2 BHK)',
        note: 'Senior owners ask for easy-reach storage, non-slip floors and well-lit spaces.',
      },
    ],
    briefs: [
      'Refit a kitchen in a long-lived family house so it keeps the existing doorway but gains modern counters and storage.',
      'Prepare a ground-floor room for an older parent, with a bed at a comfortable height and a bathroom with grab rails.',
      'Convert a spare room into a studio or hobby room for a family member who works from home.',
      'Redo flooring across an older house floor so rooms connect smoothly, with matching skirting and clean thresholds.',
    ],
    access:
      'Lanes within the colony are usually organised but fairly narrow, and parking along them is common. A delivery vehicle may need to stop at the lane entrance. Many houses are low-rise without lifts, so carrying distances are short but stairs can be steep. The local club or neighbours may have views on timing, especially around Puja season.',
    style:
      'A comfortable, lived-in look suits Parnasree homes. Warm wood tones, soft lighting and simple modular units help older houses feel fresh without losing familiarity. Easy-to-reach storage and safe, non-slip floors matter in homes where several generations live together.',
    landmarks: ['Behala Flying Club', 'Behala Chowrasta'],
    nearby: ['behala', 'barisha', 'thakurpukur', 'haridevpur'],
    faqs: [
      {
        question:
          'I want to modernise my Parnasree house but keep its original feel. Is that possible?',
        answer:
          'Yes. Many owners keep features they like, such as tall doors, old window frames or a particular floor, and update the kitchen, bathrooms and storage around them. The 3D visualisation shows how new units sit with the existing rooms, so you can decide what to keep before work starts.',
      },
      {
        question: 'Can interiors be planned for older family members at home?',
        answer:
          'Yes. We can plan wardrobes with shelves at easy reach, wider walking space, non-slip flooring and well-placed lighting. At the consultation, tell us about any mobility needs and we will include them in the design. Bathroom changes are listed separately in the itemised estimate.',
      },
      {
        question:
          'When should work be scheduled so it does not clash with Puja?',
        answer:
          'We suggest finishing well before the festival season, since lanes get crowded and many families host guests. With delivery within 45 days of design sign-off, working back from your Puja date shows when work needs to begin. Please tell us your preferred deadline at the first consultation.',
      },
    ],
    geo: { lat: 22.487, lng: 88.318 },
  },
];
