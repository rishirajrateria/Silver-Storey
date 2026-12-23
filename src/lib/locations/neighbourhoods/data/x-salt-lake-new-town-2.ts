import type { NeighbourhoodData } from '../types';

/** Salt Lake and New Town, second batch: northern fringe localities and Salt Lake Sector IV. */
export const X_SALT_LAKE_NEW_TOWN_2_NEIGHBOURHOODS: NeighbourhoodData[] = [
  {
    slug: 'teghoria',
    name: 'Teghoria',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    summary:
      'Teghoria lies on the north-eastern edge of the city along VIP Road, north of Baguiati and not far from Kaikhali and the airport side. Older settlement and newer apartment blocks stand close together, with canals nearby.',
    housingStock:
      'Much of the housing grew up as the city spread outward along VIP Road: modest independent houses on small plots, older two or three storey blocks, and newer apartment buildings that replaced some of them. Because plot sizes and builders vary from lane to lane, no two buildings can be assumed to share the same fittings, wall condition or lift arrangement.',
    homes: [
      {
        type: 'Mid-rise apartment flat',
        size: '850–1,400 sq ft (2–3 BHK)',
        note: 'Owners usually ask for a full kitchen and wardrobe package, with a compact study corner added in the second bedroom.',
      },
      {
        type: 'Small independent house floor',
        size: '700–1,300 sq ft (2–3 BHK)',
        note: 'Families renovate one floor at a time, mostly bathrooms, flooring and storage, while the rest of the house stays occupied.',
      },
      {
        type: 'Newly handed-over apartment',
        size: '1,000–1,600 sq ft (2–3 BHK)',
        note: 'First-time owners arrive with a bare shell and want a single plan covering carpentry, false ceiling, lighting and paint.',
      },
    ],
    briefs: [
      'Replace damp-affected lower wardrobes in a ground or first floor flat with moisture-resistant panels raised off the floor.',
      'Turn a small second bedroom into a work-from-home room for someone commuting less often towards Salt Lake or the airport.',
      'Refit an ageing kitchen in a house floor with new plumbing lines, an exhaust and a proper chimney route.',
      'Add a fold-down dining table and shoe storage to the entrance of a compact flat.',
      'Redo bathroom waterproofing before laying new tiles, since older buildings here often show seepage on shared walls.',
    ],
    access:
      'Lanes off VIP Road can be narrow, and during the rains some stretches of road stay wet for a while, so we plan delivery days around the weather. Smaller blocks without a lift mean panels go up by stair, so we allow extra time. Apartment associations commonly set working hours and may charge a deposit, so please check yours before dates are fixed.',
    style:
      'Light laminates, pale tiles and storage that reaches the ceiling suit flats like these. Since the humidity is high for much of the year, we lean towards finishes that wipe clean and carcasses that tolerate moisture, rather than delicate surface treatments.',
    landmarks: ['VIP Road'],
    nearby: ['kaikhali', 'lake-town', 'kestopur', 'baguiati', 'bagjola'],
    faqs: [
      {
        question: 'Is dampness a concern for new woodwork in a Teghoria flat?',
        answer:
          'It can be, because parts of the area sit on low ground and the monsoon is humid. We inspect walls for seepage at the site measurement, recommend repairs before carpentry starts, and use moisture-resistant boards with sealed edges. Ground floor and top floor flats usually get the closest attention, since they are more exposed.',
      },
      {
        question:
          'Can you work in a flat on a lane that large vehicles cannot enter?',
        answer:
          'Yes. Panels are cut at our Tangra workshop and can be brought in smaller vehicles and carried the last stretch by hand. We confirm the access route and any gate or society timing at the site measurement, so that delivery does not stall once your 45-day delivery period begins.',
      },
      {
        question:
          'I have bought a new flat here. What do I need before interiors begin?',
        answer:
          'Take possession, then ask your association for its interior work rules and any deposit. After that we arrange a free consultation and site measurement, prepare an itemised estimate with a 3D visualisation, and begin on design sign-off. The 45-day delivery period runs from that sign-off.',
      },
    ],
    geo: { lat: 22.62, lng: 88.43 },
  },
  {
    slug: 'salt-lake-sector-iv',
    name: 'Salt Lake Sector IV',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    qualifier: 'East Side',
    differsFrom: {
      slug: 'salt-lake-sector-v',
      text: 'Sector IV lies towards the Sector V side but is a residential sector of rebuilt plot blocks, while Sector V is the technology and office district at the eastern end of Salt Lake.',
    },
    summary:
      'Sector IV is one of the numbered sectors of Bidhannagar, the planned township east of the old city. Like its neighbours it has a regular grid of blocks, wide roads and plots set back from the street.',
    housingStock:
      'Salt Lake was laid out on reclaimed marshland as a planned township, and plots were allotted on lease with fixed building rules. In most sectors you see houses from the early decades, many now rebuilt as three or four storey blocks with a flat on each floor. Owners often live on one floor and let or give the others to relatives, so the owner family usually shares the plot. Rebuilt blocks may have a lift; many older houses do not. Sector IV lies towards the Sector V side of Bidhannagar.',
    homes: [
      {
        type: 'Rebuilt plot block flat',
        size: '1,000–1,800 sq ft (2–3 BHK)',
        note: 'Owners ask for a full interior plan for one floor of a rebuilt block, including a dedicated puja corner.',
      },
      {
        type: 'Older independent house floor',
        size: '1,200–2,200 sq ft (3–4 BHK)',
        note: 'Families modernise kitchens, bathrooms and wardrobes while keeping the original room sizes.',
      },
      {
        type: 'Rented-out flat refresh',
        size: '700–1,200 sq ft (1–3 BHK)',
        note: 'Landlords look for durable fittings, hard-wearing finishes and storage that suits tenants who move in and out.',
      },
    ],
    briefs: [
      'Redesign the ground-floor kitchen of an older Salt Lake house so it opens onto the dining space, keeping the existing drainage points.',
      'Fit wardrobes and a study desk for children in a flat on the first floor of a family-owned block.',
      'Build a puja shelf, crockery unit and TV wall in a living room with a large window.',
      'Refresh a flat before letting it, with durable laminates, a modular kitchen and one fitted wardrobe per bedroom.',
    ],
    access:
      'Roads inside the sectors are wide, but plots are set back behind boundary walls, so vehicles may have to stop at the gate. Some rebuilt blocks have lifts, so we check lift size for tall panels. Because owners often live in the same building, agree noisy work hours with neighbours first.',
    style:
      'A quiet, family-oriented look suits these homes: wood tones, soft whites and simple handles. Where rooms get good daylight, modest colours and uncluttered storage let the daylight do the work, with a few warm accents for the living room.',
    landmarks: [],
    nearby: ['salt-lake-sector-iii', 'salt-lake-sector-v', 'salt-lake'],
    faqs: [
      {
        question:
          'Does building a new cabinet in my Salt Lake house need any permission?',
        answer:
          'Furniture inside a room generally does not need municipal approval, but changes to walls, stairs or outside areas can. Plot rules in Salt Lake are specific, so check with the municipal body and your co-owners. We confine interior work to what you are permitted to do and point out anything that needs a separate sanction.',
      },
      {
        question:
          'My house floor has no lift. Can large wardrobes still be installed?',
        answer:
          'Yes, because our modular units are made at the Tangra workshop in panels and assembled in the room. We still check the staircase width at the site measurement, so we know whether tall carcass panels need to be cut in smaller pieces. Install time is planned with that extra carrying in mind.',
      },
      {
        question:
          'We share the plot with relatives on other floors. How is noise handled?',
        answer:
          'We discuss working hours with you before work begins and suggest times that respect the other floors. Cutting and drilling are done mostly at the workshop, so noisy work on site is limited to fitting. If your family or association sets hours, we follow them and plan the schedule around them.',
      },
    ],
    geo: { lat: 22.573, lng: 88.42 },
  },
  {
    slug: 'kaikhali',
    name: 'Kaikhali',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    summary:
      'Kaikhali lies in the north-east, close to Netaji Subhas Chandra Bose International Airport, where VIP Road meets other busy routes. Market streets, older houses and apartment blocks sit side by side around the crossing.',
    housingStock:
      'Housing here is mixed. Older independent houses and small blocks line the lanes close to the main roads, while newer apartment buildings stand on plots that once held single homes. The airport is close, so some owners buy with travel convenience in mind. Rented flats are common.',
    homes: [
      {
        type: 'Apartment near the main road',
        size: '800–1,300 sq ft (2–3 BHK)',
        note: 'Owners ask for sound-conscious bedrooms, with heavier curtains, wardrobes along the road-facing wall and a closed kitchen.',
      },
      {
        type: 'Older house floor',
        size: '700–1,200 sq ft (2–3 BHK)',
        note: 'Residents repair plumbing and flooring first, then replace tired wardrobes and add a better kitchen.',
      },
      {
        type: 'Bought-to-let flat',
        size: '600–1,000 sq ft (1–2 BHK)',
        note: 'Landlords want hard-wearing finishes and low-maintenance fittings that can be refreshed between tenants.',
      },
    ],
    briefs: [
      'Position wardrobes and a thick-panelled partition along a road-facing bedroom wall so the room feels quieter.',
      'Redesign a small kitchen for a rented flat with a compact modular layout and wipe-clean laminates.',
      'Add a foyer shoe unit and a utility corner to a flat with a tight entrance passage.',
      'Equip a bedroom for a family member who works shifts, with blackout curtain tracks and a dedicated desk.',
    ],
    access:
      'Main roads around the crossing can be congested during the day, so deliveries are planned for quieter hours. Several lanes are narrow and may not take a large vehicle, so our workshop sends panels in smaller trucks if needed. Whether your building has a lift changes how panels reach the flat, so we confirm it at the site measurement.',
    style:
      'Bedrooms facing the road benefit most from closed storage and soft lighting; neutral walls and good ventilation do the rest. Closed windows and good ventilation matter more here than decorative features.',
    landmarks: ['Netaji Subhas Chandra Bose International Airport'],
    nearby: ['teghoria', 'baguiati', 'rajarhat', 'bagjola'],
    faqs: [
      {
        question:
          'Can interiors reduce noise from the roads and aircraft near Kaikhali?',
        answer:
          'They can help, though they cannot remove it. Placing wardrobes against a noisy wall, adding a padded headboard panel and using thick curtains reduce the sound inside. Window glass and sealing are building-level choices, so ask your association before changing them. We suggest layouts that keep bedrooms away from the loudest side.',
      },
      {
        question:
          'Do you take up small flats that are being renovated for rent?',
        answer:
          'Yes. For rental flats we suggest durable laminates, a modular kitchen and fitted wardrobes, which cut repair costs between tenants. We still begin with a free consultation and site measurement, then give an itemised estimate, so you can choose what to include and what to leave out.',
      },
      {
        question: 'Is it difficult to deliver materials to a flat in Kaikhali?',
        answer:
          'Traffic near the main crossing can slow vehicles, so we schedule delivery at quieter hours and use smaller trucks on narrow lanes. At the site measurement we check the lane, the gate and the lift, so the delivery plan is ready before your design sign-off and the 45-day delivery period starts.',
      },
    ],
    geo: { lat: 22.64, lng: 88.43 },
  },
  {
    slug: 'bagjola',
    name: 'Bagjola',
    city: 'kolkata',
    zone: 'Salt Lake and New Town',
    summary:
      'Bagjola is a northern locality beside the Bagjola canal, one of the drainage channels of the low ground north of Salt Lake.',
    housingStock:
      'Beside the canal, plots and lanes vary a good deal. Expect single-family houses, small blocks of flats and some newer apartment buildings, often extended over the years, so floor levels may differ between rooms. Many houses are family-owned and have been built or added to in stages.',
    homes: [
      {
        type: 'Owner-built independent house',
        size: '1,000–2,000 sq ft (2–4 BHK)',
        note: 'Families extend and refit in stages, adding wardrobes, a modern kitchen and a first-floor family room as needs change.',
      },
      {
        type: 'Small apartment block flat',
        size: '750–1,200 sq ft (2–3 BHK)',
        note: 'Owners want storage that makes use of every wall and furniture that does not crowd small rooms.',
      },
      {
        type: 'Newer low-rise apartment',
        size: '900–1,500 sq ft (2–3 BHK)',
        note: 'Buyers hand over bare flats and look for a full turnkey plan with false ceiling, lighting and fitted storage.',
      },
    ],
    briefs: [
      'Replace swollen low cupboards in a ground-floor room with raised, moisture-resistant units and sealed edges.',
      'Fix the layout of a house that has been extended, giving the kitchen a clean path to the dining area.',
      'Create a combined study and guest room on the first floor of a family house.',
      'Fit an outdoor-facing shoe and umbrella unit near the entrance to keep wet footwear out of the living room.',
    ],
    access:
      'Roads near the canal can be narrow and are sometimes soft or flooded after heavy rain, so we avoid delivering during bad weather and tell you if dates shift. Smaller blocks may have no lift, so panels are carried up the stairs. Please confirm any plot-owner or association rules on working hours before we fix a start date.',
    style:
      'Warm, practical interiors work well here: wood-look laminates on units lifted clear of the floor, light walls that bounce daylight around, and ventilated storage rather than tightly shut low cupboards. Simple furniture with sealed edges copes better with humid monsoon months than delicate finishes.',
    landmarks: ['Bagjola Canal'],
    nearby: ['kestopur', 'baguiati', 'teghoria', 'kaikhali'],
    faqs: [
      {
        question:
          'Is flooding or waterlogging a risk for new interiors in Bagjola?',
        answer:
          'Some low pockets can hold water after heavy rain, so it varies by plot and road. We ask about past waterlogging at the site measurement, then keep new woodwork raised off the floor and use moisture-resistant boards. We cannot change the drainage of your lane, so check with neighbours too.',
      },
      {
        question:
          'Can you renovate a house that has been extended over several years?',
        answer:
          'Yes. Extended houses often have floor level changes, uneven walls and mixed wiring, which we record at the site measurement. We then plan fittings that suit those conditions rather than assuming a standard shell. Anything structural, such as moving a load-bearing wall, needs a qualified engineer and the right sanction from you.',
      },
      {
        question:
          'How long does a full home interior take once the design is final?',
        answer:
          'Delivery is within 45 days of design sign-off, which follows the free consultation, site measurement, itemised estimate and 3D visualisation. Rain, access and any repairs needed first can affect scheduling on site, and we tell you early if a particular plot is likely to need more time.',
      },
    ],
    geo: { lat: 22.62, lng: 88.4 },
  },
];
