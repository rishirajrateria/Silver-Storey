import type { DistrictData } from '../types';

/** Content for the batch "d" districts; see plan.ts for the slugs this file owns. */
export const DISTRICTS_D: DistrictData[] = [
  {
    slug: 'howrah',
    name: 'Howrah',
    headquarters: 'Howrah',
    towns: [
      'Bally',
      'Uluberia',
      'Domjur',
      'Sankrail',
      'Amta',
      'Bagnan',
      'Udaynarayanpur',
    ],
    summary:
      'Howrah district faces Kolkata across the Hooghly and runs south-west towards the Damodar and Rupnarayan rivers. Dense engineering and foundry neighbourhoods by the river give way to paddy fields, ponds and village clusters further out.',
    housing:
      'Close to the river, in Bally, Shibpur and the older lanes, narrow multi-storey houses with shared walls are common, and owners usually renovate in stages. Along the arterial roads towards Uluberia and Domjur, small apartment blocks are replacing older plots. Further out, around Amta and Bagnan, families live in detached houses with open yards, often with a relative on each floor.',
    conditions:
      'Howrah sits low on the delta, so ground floors can pick up damp in the monsoon, and parts of the western blocks near the Damodar and Rupnarayan have a history of water-logging. We check plinth level and wall dampness at measurement. Industrial belts also carry dust, so we favour sealed shutters and surfaces that wipe clean.',
    logistics:
      'Riverside Howrah towns such as Bally and Shibpur are among the closer sites, but the trip from our Tangra workshop crosses the Hooghly by bridge, and bridge traffic can stretch it. Uluberia, Amta and Bagnan are farther down the road network, roughly one to two hours depending on the day. We time deliveries outside peak hours.',
    briefs: [
      'Converting a narrow, deep family house in Bally into brighter rooms with built-in storage along the long side walls.',
      'A new flat on the Uluberia road needing a fitted kitchen, bedroom wardrobes and a TV unit.',
      'Moisture-resistant boards and lifted plinth storage for a low-lying village house near Amta that takes in damp every monsoon.',
      'A shop-front office and living space combined for a family that works from the same building.',
    ],
    style:
      'Howrah homes are practical and tightly planned, so the look that works is plain and well organised: light walls, fitted storage that uses every metre of wall, easy-clean surfaces for dusty roads, and a few warm wood details borrowed from old family furniture.',
    landmarks: [
      'Belur Math, Bally',
      'Acharya Jagadish Chandra Bose Indian Botanic Garden, Shibpur',
    ],
    nearbyCities: ['howrah', 'kolkata', 'barrackpore', 'kharagpur'],
    faqs: [
      {
        question:
          'Is Bally or Uluberia too far for a Kolkata studio to handle an interior?',
        answer:
          'No. Bally and Uluberia are both within a day-trip drive of our Tangra workshop in Kolkata, though bridge traffic can slow the Bally route. We book the site measurement at a time that avoids heavy bridge traffic and confirm delivery dates before you sign off the design, so a Howrah district address does not complicate the schedule.',
      },
      {
        question:
          'My ground-floor house near Amta gets damp in the rains. What do you suggest?',
        answer:
          'We inspect the lower walls and floor during measurement, then recommend moisture-resistant boards, raised bases for base units and sealed edges. If a wall is wet, we advise treating it before storage is fixed against it, because no board finish will hold up against a wall that keeps taking in water.',
      },
      {
        question:
          'Can an old multi-storey family house in Howrah be redone one floor at a time?',
        answer:
          'Yes. Many families in older Howrah houses do it in phases so they can keep living in the rest of the building. Each phase gets its own itemised estimate, the 10-year warranty on modular components and workmanship applies to what we fit, and we keep the stairs and shared areas usable between phases.',
      },
    ],
    geo: { lat: 22.589, lng: 88.31 },
  },
  {
    slug: 'darjeeling',
    name: 'Darjeeling',
    headquarters: 'Darjeeling',
    towns: [
      'Kurseong',
      'Mirik',
      'Ghoom',
      'Sukna',
      'Matigara',
      'Naxalbari',
      'Bagdogra',
    ],
    summary:
      'The district climbs from the plains near Siliguri through Terai forest and tea slopes to ridges above two thousand metres. Darjeeling, Kurseong and Mirik sit in the hills, while Siliguri subdivision lies below. Tea estates and the toy-train line shape the landscape.',
    housing:
      'On the ridges, houses are built on steep plots, often in tiers with a small flat roof or terrace for each level, and timber-framed or tin-roofed colonial-era cottages still stand beside newer concrete blocks. Homeowners tend to renovate for warmth. Below the hills, in Matigara, Sukna and Naxalbari, plots are flatter and low-rise flats and detached houses are more usual.',
    conditions:
      'Hill sites see heavy monsoon rain, persistent mist and cold winters, so walls can stay damp for weeks and wood can swell. We specify sealed edges, moisture-resistant boards and tight shutters, and we plan for rooms that are heated rather than cooled. In the plains subdivision, heat and humidity matter more, so ventilation leads the design.',
    logistics:
      'Siliguri is roughly 550 to 600 km from Kolkata by road, and the hill towns are a further climb beyond it, so visits are planned in blocks rather than single trips. Units are built in Tangra and sent as flat-packed sections that can be carried up narrow hill lanes. Please tell us early about road width and stairs at the site.',
    briefs: [
      'A warm, well-sealed living room in a hill cottage in Kurseong, with fitted storage and a window seat.',
      'Compact wardrobes and a kitchen for a terraced home on a steep plot in Darjeeling.',
      'A homestay owner in Mirik wanting guest rooms with fitted storage and durable surfaces.',
      'A modular kitchen and study for a family flat near Matigara or Sukna in the plains subdivision.',
    ],
    style:
      'Hill homes suit warm timber tones, wool and cane textures, deep window seats that catch the light, and storage that fits under sloping ceilings. Lower down, in the Terai, lighter finishes and open cross-ventilation suit the climate better.',
    landmarks: [
      'Darjeeling Himalayan Railway',
      'Batasia Loop',
      'Tiger Hill',
      'Sumendu Lake, Mirik',
    ],
    nearbyCities: ['darjeeling', 'siliguri', 'jalpaiguri'],
    faqs: [
      {
        question:
          'Will you work in a hill town like Kurseong or Mirik when your workshop is in Kolkata?',
        answer:
          'Yes, hill towns are included. The trip from Kolkata is long, so we group measurement and installation visits and agree dates with you before work begins. Because modular units reach the site as flat sections, narrow lanes and tiered plots are workable.',
      },
      {
        question:
          'How do you deal with damp and cold in a Darjeeling district house?',
        answer:
          'At measurement we note damp patches and window gaps. Boards that resist moisture, sealed edges and snug shutters help against mist and monsoon swelling. If a roof or wall is leaking, have it repaired first, otherwise the new interior will absorb the damage.',
      },
      {
        question:
          'Can furniture be carried to a house reached only by steps or a narrow path?',
        answer:
          'Usually yes, because modular units are delivered in sections instead of finished pieces. Tell us about the stairs, lane width and the last stretch from the road when you book the measurement, and we plan the section sizes and delivery accordingly. Final assembly takes place inside the room.',
      },
    ],
    geo: { lat: 27.041, lng: 88.266 },
  },
  {
    slug: 'jalpaiguri',
    name: 'Jalpaiguri',
    headquarters: 'Jalpaiguri',
    towns: [
      'Maynaguri',
      'Dhupguri',
      'Mal Bazar',
      'Nagrakata',
      'Banarhat',
      'Gairkata',
    ],
    summary:
      'Jalpaiguri district lies in the Dooars, the forested plain beneath the Himalayan foothills. The Teesta and its tributaries cross it, tea gardens fill much of the land, and national park and sanctuary forest sits close to many towns.',
    housing:
      "Tea-garden country has planters' bungalows and staff quarters, some of them old single-storey houses on raised plinths with deep verandas. In Dhupguri, Maynaguri and Mal Bazar, families usually live in detached houses with yards, and small commercial buildings often include a home on the upper floor. Apartment blocks are fewer than in the big cities and cluster near the district town.",
    conditions:
      'The Dooars is among the wetter parts of the state, and rivers that rise in the monsoon cross the plain. Constant moisture means we choose moisture-resistant boards, check floor levels and avoid untreated timber near the ground. In garden and forest-edge areas termites are a real risk, so we ask about pest control before wood is fitted.',
    logistics:
      'The district is roughly 600 km from Kolkata by road, so we combine measurement visits and send units from Tangra in sections. We confirm access to remote garden roads beforehand, since forest-edge and unmade tracks can slow trucks in the rains.',
    briefs: [
      'Updating a veranda-fronted bungalow in a tea garden area with new kitchen, storage and lighting while keeping the high ceilings.',
      'A shop-and-home layout in Dhupguri or Maynaguri with a fitted office corner and family rooms above.',
      'Wardrobes with termite-aware detailing and a small prayer niche for a detached house near Mal Bazar.',
      'A guesthouse owner near the forest wanting durable fitted storage and easy-clean surfaces in several rooms.',
    ],
    style:
      'The Dooars suits a calm, outdoors-facing look: light cane and bamboo-toned accents, green and earth palettes, wide windows and uncluttered veranda-like spaces, with practical built-in storage kept plain so the planter-era architecture still shows.',
    landmarks: [
      'Gorumara National Park',
      'Chapramari Wildlife Sanctuary',
      'Teesta Barrage, Gajoldoba',
    ],
    nearbyCities: ['jalpaiguri', 'siliguri', 'darjeeling'],
    faqs: [
      {
        question:
          'Do you take on interiors in Dooars towns like Mal Bazar or Dhupguri?',
        answer:
          'Yes, towns across Jalpaiguri district are within our area. The distance from Kolkata is large, so measurement dates and delivery are agreed in advance, and delivery is within 45 days of design sign-off. Send us the town and what kind of building it is, and we will say how we would handle it.',
      },
      {
        question: 'Is termite damage a concern for new modular wardrobes here?',
        answer:
          'It can be, especially near gardens and forest edge. We recommend checking for termites before work begins and treating the building if needed. Our modular components are built from moisture-resistant boards, and the 10-year warranty covers the components and workmanship we supply, but pest control for the building itself is best settled first.',
      },
      {
        question:
          'My tea-garden bungalow has high ceilings and old floors. Can that be kept?',
        answer:
          'Yes. We measure the rooms and note what should stay, such as ceilings, floors and verandas, and design fitted storage and a kitchen that sit within them. The complimentary 3D visualisation shows the result before you approve the design, so you can adjust anything that clashes with the old structure.',
      },
    ],
    geo: { lat: 26.54, lng: 88.72 },
  },
  {
    slug: 'purba-bardhaman',
    name: 'Purba Bardhaman',
    headquarters: 'Bardhaman',
    towns: ['Kalna', 'Katwa', 'Memari', 'Guskara', 'Galsi', 'Ausgram'],
    summary:
      'Purba Bardhaman is mostly flat alluvial farmland, long associated with rice, with the Bhagirathi along its eastern side and the Damodar running through its south. Besides Bardhaman, it has riverside temple towns such as Kalna and Katwa and rice-mill towns along the roads and rails.',
    housing:
      'Outside the city, most families own their land and build detached houses with yards, often adding a floor as the family grows. In Kalna and Katwa, old brick houses with courtyards and arched doorways survive beside new two- and three-storey homes. Small apartment blocks appear mainly near stations and along the main roads in Memari and Guskara.',
    conditions:
      'The plain is hot and humid in summer and wet in the monsoon, with the rivers rising in heavy years. Paddy-season dust and moisture both reach indoor surfaces, so we choose washable laminates and moisture-resistant boards for kitchens. Ground-floor level and plinth height are checked at measurement, especially near the river.',
    logistics:
      'Bardhaman town sits on the main Howrah line and the old Grand Trunk Road, and Memari is on the same corridor. Bardhaman and Memari are roughly one and a half to two and a half hours from Kolkata by road, and Kalna and Katwa a little longer. We send units from Tangra by truck.',
    briefs: [
      'Renovating a brick courtyard house in Kalna so a joint family can share a modern kitchen and keep the old verandah.',
      'A top-floor extension in Katwa with wardrobes, a study and a small family puja corner.',
      'A rice-trader family home in Memari that also needs a small office room fitted near the entrance.',
      'Ground-floor storage in a village house, with raised bases and easy-clean finishes for the kitchen.',
    ],
    style:
      'Plain, grounded interiors suit the district: lime-toned or pale walls, red-oxide or terracotta accents, simple teak-look shutters and storage that tucks beside existing arches. The temple-town houses reward a quiet approach that leaves the brickwork and mouldings visible.',
    landmarks: [
      '108 Shiva Temples, Kalna',
      'Lalji Temple, Kalna',
      'Curzon Gate, Bardhaman',
    ],
    nearbyCities: ['bardhaman', 'durgapur', 'kolkata'],
    faqs: [
      {
        question:
          'We live in Kalna in an old courtyard house. Can you modernise the kitchen without changing the structure?',
        answer:
          'In most cases, yes. We measure the room, see which walls and arches must stay, and design a modular kitchen to sit inside the existing layout. You can review the 3D visualisation, which is complimentary, before approving the design, and any structural work is discussed with you separately.',
      },
      {
        question: 'How soon can a visit happen if we are in Memari or Guskara?',
        answer:
          'Memari lies on the main Howrah-Bardhaman corridor and Guskara on the Bardhaman-Katwa line, so both are straightforward to reach. After the free consultation we fix a measurement date together. Delivery is within 45 days of design sign-off, and we tell you early if anything shifts.',
      },
      {
        question:
          'Is dust from nearby rice mills and fields a problem for fitted furniture?',
        answer:
          'Dust shows up more on open shelves than on closed storage, so we usually suggest shutters over open units and washable laminates in busy areas. Moisture-resistant boards are used for kitchens and bathrooms. We talk through placement of the units at the design stage, based on how your rooms are used.',
      },
    ],
    geo: { lat: 23.232, lng: 87.861 },
  },
  {
    slug: 'paschim-bardhaman',
    name: 'Paschim Bardhaman',
    headquarters: 'Asansol',
    towns: [
      'Durgapur',
      'Kulti',
      'Raniganj',
      'Jamuria',
      'Barabani',
      'Pandabeswar',
      'Salanpur',
    ],
    summary:
      'Carved out of the old Bardhaman district in 2017, this is the state’s industrial and coal belt, rising on laterite uplands between the Damodar and Ajay rivers. Steel, coal, railway workshops and power plants drive its towns, with the Jharkhand border to the west.',
    housing:
      'Housing here grew around employers, so company and railway quarters, staff colonies and small apartment blocks sit close to older town houses. Durgapur and Asansol have the larger apartment stock. In Raniganj, Kulti and Jamuria the mix is lower-rise, and some mining areas have building restrictions, so owners check before major changes.',
    conditions:
      'Summers are hotter and drier than in the delta, and the red laterite soil and coal and steel activity mean fine dust settles indoors. We recommend sealed shutters, closed storage and surfaces that wipe clean. In a few colliery areas the ground can subside, so we ask about building condition before fixing heavy storage to walls.',
    logistics:
      'Durgapur is about 160 km from Kolkata and Asansol about 200 km, which is a few hours on the main highway, longer in heavy traffic. We plan visits in blocks, deliver from Tangra by truck, and coordinate with colony or society offices on permitted working and delivery hours.',
    briefs: [
      'Fitted kitchen and bedroom storage for a flat in an apartment block in Durgapur.',
      'Refreshing an older staff-colony house with dust-sealed storage, new lighting and a larger dining space.',
      'A retiree’s detached home in Asansol with ground-floor bedroom storage and a prayer unit.',
      'Home study and work corner for a family in Raniganj or Kulti.',
    ],
    style:
      'A grounded, practical look suits the coalfield belt: light walls to counter the heat, closed storage in pale or wood-grain finishes, durable flooring, and a few deep terracotta or rust tones that echo the laterite earth outside.',
    landmarks: [
      'Durgapur Barrage',
      'Kalyaneswari Temple, Salanpur',
      'Chittaranjan Locomotive Works, Chittaranjan',
    ],
    nearbyCities: ['asansol', 'durgapur', 'bardhaman', 'raniganj'],
    faqs: [
      {
        question:
          'Our colony or society limits working hours. Can you work within that?',
        answer:
          'Yes. Share the society or colony rules with us at the measurement visit, including permitted hours and lift or gate rules, and we plan installation around them. Because units are built in our workshop and fitted on site, less cutting and finishing happens inside your home.',
      },
      {
        question:
          'Will coal and steel dust ruin fitted wardrobes and kitchens in Asansol or Kulti?',
        answer:
          'Fine dust gets into open shelving first, so we favour closed shutters, tight edges and easy-clean laminates. Dust cannot be removed entirely, but good seals and regular wiping keep fitted units looking fresh. The 10-year warranty on modular components and workmanship applies to what we install.',
      },
      {
        question:
          'Is Paschim Bardhaman too far from Kolkata for delivery within 45 days of design sign-off?',
        answer:
          'Delivery is within 45 days of design sign-off. Distance is handled by planning visits ahead and sending units by road from Tangra. If a site problem such as wall repairs could affect the schedule, we raise it with you before installation begins.',
      },
    ],
    geo: { lat: 23.685, lng: 86.974 },
  },
];
