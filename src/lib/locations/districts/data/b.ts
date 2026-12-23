import type { DistrictData } from '../types';

/** Content for the batch "b" districts; see plan.ts for the slugs this file owns. */
export const DISTRICTS_B: DistrictData[] = [
  {
    slug: 'murshidabad',
    name: 'Murshidabad',
    headquarters: 'Baharampur',
    towns: [
      'Jangipur',
      'Lalbagh',
      'Kandi',
      'Dhulian',
      'Raghunathganj',
      'Beldanga',
      'Domkal',
    ],
    summary:
      'Murshidabad sits on the banks of the Bhagirathi and was the capital of the Nawabs of Bengal. Silk weaving, palaces and mosques mark the district, while Baharampur works as its busy modern town.',
    housing:
      'Around Lalbagh and the old nawabi quarter, many families live in large, aging houses with thick walls, tall doors and shared courtyards, and renovate one portion at a time. Baharampur and Jangipur have a growing number of small apartment blocks and new independent houses built by families who work in trade, teaching or the silk business. Storage is often the main request, since many older homes hold a lot of inherited furniture.',
    conditions:
      'Monsoon rain and the nearby river keep ground moisture high, and the Ganga and Bhagirathi shift their banks in some stretches, so ground-floor walls in some houses carry damp. Pre-monsoon summers are hot and can crack poorly seasoned wood. We check walls at measurement and specify BWP plywood with sealed edges in wet zones.',
    logistics:
      'Baharampur is about five to six hours by road from our Tangra workshop in Kolkata, depending on traffic and route. We fix the site visit date with you in advance. Modular units are made in Tangra and trucked to your home, and our installation team travels to fit them.',
    briefs: [
      'Fitting wardrobes and a modular kitchen into a large old house without disturbing its arches, jaali windows or high ceilings.',
      'A weaver’s family home that needs display shelving for finished silk plus ordinary bedroom storage on a limited budget.',
      'A first apartment in Baharampur for a couple moving back from a bigger city, with compact storage and a clear living area.',
      'Replacing worn kitchen cabinets damaged by damp with moisture-resistant units and a proper chimney position.',
    ],
    style:
      'The district suits warm, quiet interiors that nod to nawabi detail without copying it. Arched niches, dark teak tones, brass fittings and silk-inspired fabric accents work well, with plain modular shutters keeping the storage modern and uncluttered.',
    landmarks: ['Hazarduari Palace', 'Katra Mosque', 'Nizamat Imambara'],
    nearbyCities: ['kolkata', 'bardhaman'],
    faqs: [
      {
        question:
          'Can you design modular storage for a big old house near Lalbagh?',
        answer:
          'Yes, in most cases. We measure each room, note the walls, arches and doors that should stay, and make the storage fit around them. You see a 3D visualisation before signing off, so you can judge how a modern unit sits in an old room.',
      },
      {
        question:
          'Does a Murshidabad site need a different material from Kolkata?',
        answer:
          'Not very different, but we pay closer attention to damp. At the site visit we check ground-floor walls, and build kitchen and bathroom carcasses in BWP (boiling water proof) plywood with sealed edges. We also explain which walls should be treated first.',
      },
      {
        question:
          'How does a project in Baharampur work when you are based in Kolkata?',
        answer:
          'We take free measurements on a planned visit, prepare an itemised estimate and 3D design, and make the units in our Tangra workshop. Delivery is within 45 days of design sign-off, then our team travels with the truck and installs on site.',
      },
    ],
    geo: { lat: 24.1, lng: 88.25 },
  },
  {
    slug: 'malda',
    name: 'Malda',
    headquarters: 'English Bazar',
    towns: [
      'Old Malda',
      'Gazole',
      'Chanchal',
      'Harishchandrapur',
      'Ratua',
      'Kaliachak',
    ],
    summary:
      'Malda is known across India for its mangoes and for the ruined medieval capitals of Gour and Pandua. English Bazar and Old Malda form the twin urban core, with farming and trade supporting most households.',
    housing:
      'English Bazar has a mix of older family houses on small plots and new apartment buildings, while Old Malda and the surrounding blocks are mostly independent homes, often two or three storeys built in stages as a family grows. Many owners run a shop, a mango orchard or a trading business, so a home office or a store room is a common request alongside kitchens and wardrobes.',
    conditions:
      'Summers are hot, winters mild, and the monsoon is heavy in a district crossed by the Ganga, Mahananda and other rivers. Some low areas see flooding or bank erosion, so we ask about water levels on your plot and can raise ground-floor units on plinths where needed. We specify BWP plywood for moisture resistance.',
    logistics:
      'Malda is a long road journey from Kolkata, roughly seven to eight hours depending on traffic. Because of the distance we plan the site visit well in advance and group measurement and handover dates where possible. Units are made in our Tangra workshop, trucked to site and installed by our team.',
    briefs: [
      'A mango trader’s house that needs a separate home office with filing cabinets and a clean guest sitting area at the front.',
      'A modular kitchen with a large chimney for a family that cooks heavily and entertains relatives regularly.',
      'Wardrobes and a pooja unit for a new three-storey independent house in Old Malda.',
      'Upgrading a rented apartment in English Bazar with modular storage planned around the lease and a modest budget.',
    ],
    style:
      'Fresh, light interiors work well here, with mango-leaf greens or terracotta accents, cane and carved wood details nodding to the ruins at Gour. Keep surfaces easy to wipe, since dust and heat are part of daily life.',
    landmarks: ['Adina Mosque, Pandua', 'Gour ruins', 'Firoz Minar'],
    nearbyCities: ['berhampore', 'raiganj', 'siliguri'],
    faqs: [
      {
        question:
          'Is it practical to hire a Kolkata studio for a house in Malda?',
        answer:
          'It is, with planning. We take free measurements on a scheduled visit, then prepare the itemised estimate and 3D visualisation, and build the units in Tangra. Delivery is within 45 days of design sign-off, and our installation team travels with the units to fit them.',
      },
      {
        question:
          'Can you build a home office into a house that already has a shop at the front?',
        answer:
          'Yes. We commonly design a small office room with filing storage, a desk and good lighting, separate from the family space. We measure first, then show a 3D visualisation so you can see where files, cash drawers and shelving would go before you approve.',
      },
      {
        question:
          'How do you protect kitchen cabinets from heat and humidity in Malda?',
        answer:
          'Kitchen carcasses are BWP plywood with sealed edges and branded hardware, and we advise on chimney size for heavy cooking. We also explain care steps for hot and humid months.',
      },
    ],
    geo: { lat: 25.011, lng: 88.141 },
  },
  {
    slug: 'uttar-dinajpur',
    name: 'Uttar Dinajpur',
    headquarters: 'Raiganj',
    towns: [
      'Islampur',
      'Kaliaganj',
      'Dalkhola',
      'Chopra',
      'Hemtabad',
      'Karandighi',
    ],
    summary:
      'Uttar Dinajpur lies in the north of Bengal, with farmland, tea gardens in its north and Raiganj as the main town. It connects the plains of Malda to the foothills near Siliguri and borders Bihar.',
    housing:
      'Raiganj has older family houses alongside growing numbers of small apartment buildings, while Islampur and Kaliaganj are largely independent homes on generous plots. Many households are joint families, so wardrobes and shared kitchen storage matter more than a showpiece living room. Families who have moved away for work often renovate the family home in one stage during a visit back.',
    conditions:
      'Rain is heavy in the monsoon and the plains can hold water, so ground floors in some areas are damp for weeks. Summer heat is strong, while winter mornings can feel cool and foggy. We check wall moisture on the site visit and specify BWP plywood for kitchens, bathrooms and any storage on outside walls.',
    logistics:
      'Raiganj is a long drive from Kolkata, often nine hours or more depending on route and traffic, so we plan each visit carefully and fix dates with you early. Modular units are made in our Tangra workshop and trucked to the site, where our installation team fits them.',
    briefs: [
      'Wardrobes and a large kitchen for a joint family in Raiganj that cooks for many people every day.',
      'Renovating a family house in Islampur for a son returning from a job elsewhere, with a work-from-home corner.',
      'A modular pooja unit and shoe storage for a new house in Raiganj.',
      'Storage for a spacious older bungalow near Islampur, planned around high ceilings and large windows.',
    ],
    style:
      'Simple, durable interiors suit the district: light walls, wood tones, cane or jute accents and easy-clean surfaces. Where a house sits near tea country, wide windows and a verandah-friendly layout feel natural.',
    landmarks: ['Kulik Bird Sanctuary, Raiganj'],
    nearbyCities: ['siliguri', 'jalpaiguri'],
    faqs: [
      {
        question:
          'Do you work in Raiganj and Islampur, or only in bigger towns?',
        answer:
          'We take up projects in Raiganj, Islampur and other towns in the district, subject to a planned site visit. We measure for free, send an itemised estimate and a 3D visualisation, and build in Tangra, so the process is the same as in Kolkata.',
      },
      {
        question: 'How will my units reach a site this far from Kolkata?',
        answer:
          'The finished units leave our Tangra workshop by truck, and our installation team follows to fit them on site. Because the distance is long, we agree dates early and tell you what to prepare, such as clear access and finished walls.',
      },
      {
        question: 'Is the 10-year warranty valid outside Kolkata?',
        answer:
          'Yes. The 10-year warranty covers modular components and workmanship wherever the project is built. The Terms & Conditions set out what is excluded, including moisture damage and wear and tear, and any claim should be raised with us promptly.',
      },
    ],
    geo: { lat: 25.617, lng: 88.126 },
  },
  {
    slug: 'dakshin-dinajpur',
    name: 'Dakshin Dinajpur',
    headquarters: 'Balurghat',
    towns: [
      'Gangarampur',
      'Buniadpur',
      'Harirampur',
      'Kushmandi',
      'Tapan',
      'Hili',
    ],
    summary:
      'Dakshin Dinajpur is a quiet, mostly rural district in northern Bengal with Balurghat as its town. The Atreyee river runs through it, paddy fields dominate the landscape, and part of its edge meets the Bangladesh border.',
    housing:
      'Balurghat and Gangarampur have a mix of older single-family houses and newer two or three storey homes, with a few small apartment blocks in the town centre. Most owners build in stages and want interiors that can be finished room by room. Ground-floor plans are often open, with a verandah or sit-out, so storage is built into bedrooms and kitchens rather than the living area.',
    conditions:
      'The district is humid for much of the year and receives heavy monsoon rain, with low-lying land near rivers. Walls on ground floors often hold moisture, and termites are a concern in older timber. We check for damp and insects at the site visit and use BWP plywood and sealed edges.',
    logistics:
      'Balurghat is a long road journey from Kolkata, roughly nine to ten hours depending on route and traffic, so site visits are planned well ahead. We measure on site, make modular units in Tangra and truck them to your address, then our installation team travels to fit them.',
    briefs: [
      'A staged renovation of a family house in Balurghat, starting with the kitchen and master bedroom and leaving other rooms for later.',
      'Modular wardrobes and a dining-room crockery unit for a new two-storey home in Gangarampur.',
      'A schoolteacher’s flat that needs book storage, a study desk and a compact kitchen that keeps the room open.',
      'A pooja and shoe unit for a verandah-style house where entry is directly from the garden.',
    ],
    style:
      'Plain, warm and open interiors suit the district’s pace. Think pale walls, cane screens, simple teak-toned panels and terracotta or green accents, with built-in storage that leaves floor space free for family gatherings.',
    landmarks: ['Bangarh archaeological site', 'Atreyee riverfront, Balurghat'],
    nearbyCities: ['siliguri', 'kolkata'],
    faqs: [
      {
        question: 'Can I renovate my house in Balurghat one room at a time?',
        answer:
          'Yes. A common way to begin is with the kitchen and one bedroom. We measure the whole home first, plan a design that fits together, then build and deliver in stages you agree with us. Each stage still gets an itemised estimate and 3D visualisation before approval.',
      },
      {
        question: 'Do termites and damp matter for modular furniture here?',
        answer:
          'They do, which is why we check the site before finalising materials. Wet areas get BWP plywood with sealed edges, and we advise on treating walls where damp is visible. Care instructions are shared at handover.',
      },
      {
        question: 'Will your team really travel all the way to Balurghat?',
        answer:
          'Yes, we plan the trip in advance. Measurements and installation both need a visit, so we agree dates early and give you a checklist. The units are made in our Tangra workshop and delivered within 45 days of design sign-off, ready to fit on arrival.',
      },
    ],
    geo: { lat: 25.216, lng: 88.776 },
  },
  {
    slug: 'cooch-behar',
    name: 'Cooch Behar',
    headquarters: 'Cooch Behar',
    towns: [
      'Dinhata',
      'Tufanganj',
      'Mathabhanga',
      'Mekhliganj',
      'Haldibari',
      'Sitai',
    ],
    summary:
      'Cooch Behar was once a princely state, and its town still has wide roads, ponds and the Cooch Behar Palace from that era. The district lies close to the Assam and Bangladesh borders.',
    housing:
      'Cooch Behar town has older houses on roomy plots, many with front gardens and a verandah, along with newer apartments around the main roads. Dinhata and Tufanganj are mostly independent homes. Families often prefer big bedrooms, generous wardrobes and a proper dining space, and some renovations begin when a younger generation takes over the family house.',
    conditions:
      'Cooch Behar gets very heavy monsoon rain, and rivers such as the Torsa can flood low areas, so damp and high humidity are common. Winters are cool. We ask about past water levels at your plot, raise ground-floor units where useful, and specify BWP plywood with sealed edges and sturdy hardware.',
    logistics:
      'Cooch Behar is far from Kolkata, roughly twelve to fourteen hours by road depending on route and traffic, so we plan one scheduled site visit and keep other steps on calls. We make modular units in our Tangra workshop, truck them north, and our installation team travels to fit them.',
    briefs: [
      'Reworking an old house near the palace area so the verandah, high ceilings and original floors stay while the kitchen becomes modular.',
      'A large dining unit, crockery storage and wardrobes for a three-bedroom house in Dinhata.',
      'A garden-facing study and book storage in a home with a long front lawn.',
      'A modern apartment kitchen with a utility area and drying space that works in rainy months.',
    ],
    style:
      'The district responds well to calm, stately interiors with a hint of royal heritage: cream and deep-green palettes, carved wood details, tall mirrors and simple brass handles. We keep modular shutters plain so the architecture stays the star.',
    landmarks: [
      'Cooch Behar Palace',
      'Madan Mohan Temple',
      'Sagar Dighi, Cooch Behar',
    ],
    nearbyCities: ['jalpaiguri', 'siliguri', 'darjeeling'],
    faqs: [
      {
        question: 'Can modular interiors suit a heritage house in Cooch Behar?',
        answer:
          'Yes, if the design respects the structure. We measure, note ceilings, arches, floors and doors that should stay, and fit plain modular units around them. The 3D visualisation lets you check how it looks before you approve a single panel.',
      },
      {
        question:
          'How do you handle heavy rain and humidity in a Cooch Behar home?',
        answer:
          'Kitchens and bathrooms get BWP plywood with sealed edges, and we advise on ventilation and lifting units off damp floors. We also ask about past waterlogging at your plot before choosing finishes.',
      },
      {
        question: 'How long does a project take when the site is so far north?',
        answer:
          'Delivery is within 45 days of design sign-off. Because the journey from Kolkata is long, we fix dates for measurement and installation in advance and tell you early if access or finished walls could delay fitting. Structural work done by others can extend the overall schedule.',
      },
    ],
    geo: { lat: 26.324, lng: 89.445 },
  },
  {
    slug: 'alipurduar',
    name: 'Alipurduar',
    headquarters: 'Alipurduar',
    towns: [
      'Falakata',
      'Birpara',
      'Madarihat',
      'Kalchini',
      'Jaigaon',
      'Kumargram',
    ],
    summary:
      'Alipurduar is a Dooars district of tea estates, forests and rivers, bordering Bhutan and Assam. Its towns grew around the railway and the tea trade, and the forests of Buxa and Jaldapara lie within it.',
    housing:
      'Alipurduar town has mid-sized family houses and a few small apartment blocks, while Falakata, Birpara and Madarihat are mostly independent homes, and in forest-edge villages some houses sit on raised plinths. Tea-estate staff and traders often want sturdy wardrobes, kitchens for heavy cooking and verandah storage. Some owners also fit out rooms for guests or homestays.',
    conditions:
      'The Dooars is very wet during the monsoon, with high humidity, forest edges and rivers that can overflow. Termites and fungus are real risks for timber. We therefore specify BWP plywood, sealed edges, raised plinths and good ventilation, and we discuss pest treatment with you at measurement.',
    logistics:
      'Alipurduar is far from Kolkata, about fourteen to sixteen hours by road in normal conditions and longer in heavy rain, so we schedule visits carefully. Our carpenters build everything at the Tangra workshop before it travels north, and our installation team goes along to fit it. We tell you early if dates must change.',
    briefs: [
      'A modular kitchen and pantry for a home near a tea estate where bulk grocery storage is needed.',
      'Fitting out three or four guest rooms in a homestay with matching wardrobes, luggage racks and bathroom vanity units.',
      'Raising and sealing ground-floor storage in a house near a river that sometimes floods.',
      'Wardrobes and a pooja unit for a new house in Falakata with a covered verandah.',
    ],
    style:
      'Warm wood tones, cane, bamboo accents and soft greens suit the forest-edge setting. Interiors should feel airy, with open verandahs, simple handles and finishes that tolerate humidity, while avoiding heavy fabric in damp rooms.',
    landmarks: ['Buxa Tiger Reserve', 'Jaldapara National Park', 'Jayanti'],
    nearbyCities: ['jalpaiguri', 'siliguri'],
    faqs: [
      {
        question: 'Can you fit out homestay rooms in the Alipurduar area?',
        answer:
          'Yes. We design matching wardrobes, luggage space, vanity units and small work desks, and show them in 3D before approval. We take measurements on a planned visit and give an itemised estimate, so you can compare the cost of each room clearly.',
      },
      {
        question: 'Will wood furniture survive the humidity and termites here?',
        answer:
          'It can, with the right materials and care. We use BWP plywood, sealed edges and branded hardware, and we discuss termite treatment of walls and floors at the site visit. The warranty runs ten years on components and installation workmanship.',
      },
      {
        question: 'What if heavy rain delays delivery to Alipurduar?',
        answer:
          'We tell you as soon as we know. Our standard promise is delivery within 45 days of design sign-off, but road conditions in the Dooars can change travel dates, so we agree revised dates with you as early as possible.',
      },
    ],
    geo: { lat: 26.485, lng: 89.527 },
  },
];
