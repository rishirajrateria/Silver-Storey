import type { PlaceProfile } from '../../types';

/** Original profiles for West Bengal cities defined in ../east.ts. Keyed by city slug. Filled by the content pass. */
export const WB_CORE_PROFILES_A: Record<string, PlaceProfile> = {
  kolkata: {
    summary:
      'Kolkata sits on the east bank of the Hooghly, and its homes follow the city outward in layers: the old heritage core, the planned townships to the east and the newer towers along the Bypass and beyond.',
    housing:
      'Kolkata housing falls into eras. North and central lanes hold century-old courtyard houses and flats with high ceilings and thick walls. Ballygunge and Alipore mix bungalows with small redeveloped buildings. Many cooperative and older apartment buildings from roughly the 1960s to the 1980s are found in the southern and central neighbourhoods. Salt Lake and New Town are planned grids, and EM Bypass, Rajarhat and Joka carry newer gated towers. Buyers range from families renovating inherited flats to first-time owners fitting out new handovers.',
    conditions:
      'Monsoon rain regularly floods low roads, and ground-floor flats and old basements can stay damp for weeks, so we avoid raw timber and plain MDF near floors and specify waterproofing and moisture-resistant boards. Humidity is high most of the year. Old buildings often have uneven walls and aging wiring, and many societies restrict hours for noisy work or demand deposits and permission letters before any civil change.',
    logistics:
      'Our head office and in-house workshop are in Tangra, so for a Kolkata home the design, workshop and installation work are run from one base. Delivery is within 45 days of design sign-off. Narrow lanes, lift sizes and society parking rules decide how we schedule deliveries, and the 10-year warranty covers modular components and workmanship.',
    briefs: [
      'Renovating an inherited flat in the older north or central lanes while keeping tall windows, original floors or a carved door worth saving.',
      'Fitting a full modular kitchen and wardrobes into a compact two-bedroom apartment in a cooperative building from the 1970s or 1980s.',
      'Turning a new three-bedroom handover in a New Town or Rajarhat tower into a finished, move-in-ready home.',
      'Redesigning a Salt Lake house with a home office, a family dining room and a roof terrace used through the winter.',
      'Moisture-aware interiors for a ground-floor flat that sees water at the door every monsoon.',
    ],
    style:
      'Kolkata likes a layered, lived-in look: red-oxide or mosaic floor references, louvred shutters, cane and warm timber tones, and walls that hold books and framed art. We keep the references and simplify the lines, so the home feels local without looking like a museum.',
    landmarks: [
      'Victoria Memorial',
      'Howrah Bridge',
      'Eco Park',
      'Indian Museum',
    ],
    localities: [
      'Salt Lake (Bidhannagar)',
      'New Town',
      'Ballygunge',
      'Park Street',
      'Jadavpur',
      'Behala',
      'Garia',
      'Dum Dum',
    ],
    faqs: [
      {
        question:
          'Do I need society permission before interior work in a Kolkata flat?',
        answer:
          'Most apartment societies and cooperatives ask for written permission before work starts, and many set working hours, lift rules and a refundable deposit. Anything touching walls, plumbing or the facade usually needs extra approval. Check your society bylaws first; we can list what a given scope involves.',
      },
      {
        question:
          'Where do you build the furniture, and can I visit the workshop?',
        answer:
          'Modular units are built in our own workshop in Tangra, the same place as our head office, so the design team and the people cutting the boards sit close together. Because it is local, we can arrange a visit to see materials and finishes before you sign off the design.',
      },
      {
        question: 'How do you handle monsoon damp and waterlogging at home?',
        answer:
          'We plan around it from the start. Furniture near floors gets moisture-resistant boards and raised plinths, kitchens and bathrooms get proper waterproofing, and we advise against solid timber in the lowest cabinets. If your lane floods, tell us at the first visit so the specification reflects it.',
      },
      {
        question:
          'How long does a full home take after the design is approved?',
        answer:
          'Delivery is within 45 days of design sign-off for the scope we have agreed. Before that comes a free consultation, site measurement, an itemised estimate and a 3D visualisation, so you can see what is being built. Society restrictions on work hours can affect the installation schedule.',
      },
    ],
  },
  howrah: {
    summary:
      'Across the Hooghly from Kolkata, Howrah grew around its railway terminus, river ghats and a once-busy belt of jute mills and foundries. Today it is a dense city of old family homes and a few newer apartment blocks.',
    housing:
      'Much of Howrah is made of self-built houses on narrow plots, often shared by joint families and extended upward as the family grew. Older neighbourhoods like Shibpur and Salkia have mansions and lane-side houses with courtyards. Near Santragachi, Andul Road and the Kona Expressway, newer mid-rise apartments appear. Renovation is often a floor-by-floor affair, with owners updating a kitchen, a bedroom or a rented-out portion.',
    conditions:
      'The city sits low beside a tidal river, so ground-level dampness and rising damp in old walls are common, and heavy rain can leave streets under water. Near the remaining industrial belts and the river, dust and damp air can be hard on finishes and metal fittings. Old brick-and-lime buildings may have uneven walls and old electrical runs, so we check these before fixing anything heavy.',
    logistics:
      'Howrah is just across the Hooghly from Kolkata, but our Tangra workshop is on the far, eastern side of the city, so the drive depends on the bridges and the traffic. We plan site visits and deliveries outside the busiest hours. Modular units are built in the workshop and brought over for fitting on site. Narrow lanes can limit truck access, which we confirm during measurement.',
    briefs: [
      'Reworking one floor of a multi-generation house so that a married son gets a private kitchen and bedroom without losing the family dining room.',
      'Making a narrow, deep plot feel bright with light-coloured finishes, mirrors, and storage that sits against walls.',
      'Upgrading a decades-old kitchen with a modular layout that still lets a gas stove and a large utensil store coexist.',
      'Furnishing a new two-bedroom apartment near Santragachi with built-in wardrobes and a compact study corner.',
    ],
    style:
      'Practical and family-minded. Howrah homes lean on sturdy storage, easy-to-wipe surfaces and warm, bright colours. We use clean lines and good lighting to open up compact rooms while keeping space for puja, guests and the occasional large gathering.',
    landmarks: ['Howrah Station', 'Belur Math', 'Indian Botanic Garden'],
    localities: [
      'Shibpur',
      'Salkia',
      'Liluah',
      'Bally',
      'Santragachi',
      'Andul',
      'Kadamtala',
      'Belur',
    ],
    faqs: [
      {
        question:
          'Can you work in a narrow Howrah lane where a truck cannot enter?',
        answer:
          'Often, yes. We check lane width, stair width and turns at measurement, and size panels and carcasses to get through them. Where a vehicle cannot reach the door, units are moved in smaller loads by hand or handcart, and we flag anything that will not pass in the estimate.',
      },
      {
        question:
          'My family home is old. Will you redo walls and wiring first?',
        answer:
          'We inspect before we promise anything. If walls are damp or wiring is old, we say so in the estimate so you can decide what to repair first. Hidden problems in older buildings can change the scope, which is why repair work and new interiors stay on separate lines in the estimate.',
      },
      {
        question: 'Do you only take whole-house jobs, or one floor at a time?',
        answer:
          'We can take a single kitchen, a bedroom or a whole floor. Howrah houses are often renovated in stages, so we scope each stage in an itemised estimate and design it to match what may follow, so later work does not clash.',
      },
      {
        question: 'How do you protect finishes from dust and river air?',
        answer:
          'We choose sealed edges, laminates and hardware that resist moisture, and we avoid raw or thinly finished timber. Wardrobes are designed to close well so that dust stays out. The estimate lists the branded materials used so you know what is going into the home.',
      },
    ],
  },
  barrackpore: {
    summary:
      'Barrackpore began as a British military station on the east bank of the Hooghly, and its cantonment, riverside park and Gandhi Ghat still shape the town. Around it a long belt of mill suburbs runs up the river.',
    housing:
      'Old riverside bungalows and cantonment-era quarters sit beside plot-built family houses in Sodepur, Khardah and Titagarh. Along BT Road and Jessore Road, mid-rise apartments have multiplied, many of them compact two-bedroom homes for people who commute to Kolkata by train. Owners here often upgrade an inherited family house or fit out a first flat close to the suburban rail line.',
    conditions:
      'The river and the humidity mean damp walls, mildew in cupboards and rust on fittings, particularly in houses near the water. Older buildings have thick walls and high ceilings, which help with heat but hide old moisture. Dust and traffic along the main road corridors settle on windows, so sealed fittings and easy-clean finishes are sensible choices.',
    logistics:
      'Barrackpore is roughly 20 to 25 km north of Kolkata, a drive that can take a long time at peak hours. Our team visits for measurement and site checks, and the modular units are made in our Tangra workshop and delivered in as few trips as the scope allows. Installation follows delivery, with warranty on modular parts and workmanship.',
    briefs: [
      'Making the most of a compact two-bedroom flat with a modular kitchen, loft storage and a sliding wardrobe in the main bedroom.',
      'Refreshing a cantonment-era house with high ceilings while keeping its windows and floors.',
      'Planning a flat for a family where one member commutes by train and needs a quick, organised morning.',
      'Adding a study and storage to a family home in Sodepur or Khardah as children grow.',
    ],
    style:
      'Understated and efficient. Barrackpore interiors suit pale walls, simple joinery and furniture that folds into the room rather than dominating it. Where an older house has character, we keep it and let the new work stay quiet around it.',
    landmarks: ['Gandhi Ghat', 'Barrackpore Park'],
    localities: [
      'Barrackpore Cantonment',
      'Titagarh',
      'Khardah',
      'Sodepur',
      'Ichapur',
      'Shyamnagar',
      'Naihati',
      'Madhyamgram',
    ],
    faqs: [
      {
        question: 'Do you work in the cantonment area?',
        answer:
          'Where a home is in a cantonment, entry and work rules may differ from ordinary streets, and some properties may need permissions. We can plan around these once you tell us the address, so the team and material deliveries are cleared in advance.',
      },
      {
        question: 'Is a compact flat worth a full modular interior?',
        answer:
          'Often it is, because built-in units use height and corners that loose furniture wastes. We plan the kitchen, wardrobes and storage together in the 3D visualisation so you can judge the layout before it is built and adjust anything that feels cramped.',
      },
      {
        question: 'How do you deal with damp near the river?',
        answer:
          'Houses close to the river often show damp low on the walls and a musty smell inside cupboards. We open up a sample of skirting and cupboard backs during measurement, ask how the lane behaves in the rains, and write any treatment we think is needed as a separate line in the itemised estimate. Wardrobes are fitted off the floor with back clearance so air can move.',
      },
      {
        question: 'Does the train-line traffic affect your schedule?',
        answer:
          'The main variable is road time on BT Road and Jessore Road, so we book measurement and installation visits outside the morning and evening peaks. Design discussions can happen at our Tangra office or over video. Delivery is within 45 days of design sign-off for the agreed scope.',
      },
    ],
  },
  haldia: {
    summary:
      'Haldia is a planned industrial port town in Purba Medinipur, built where the Haldi river meets the Hooghly. Its dock complex and petrochemical industry gave it company townships and a workforce that often moves in from elsewhere.',
    housing:
      'Haldia homes include company-built townships, rented flats for engineers and shift staff, and independent houses owned by local families in places like Durgachak and Sutahata. Some residents are transferred in for a few years, while others settle. That produces two kinds of work: lighter, tenant-friendly fit-outs for rented flats and fuller interiors for owners who plan to stay.',
    conditions:
      'Salt in the air near the estuary corrodes metal, loosens paint and swells thin boards, so stainless steel, powder-coated hardware and sealed edges matter. Cyclone season brings heavy rain and strong wind, and the land is low and flat. Humidity stays high for much of the year, so wardrobes should be built with ventilation gaps.',
    logistics:
      'Haldia is roughly 120 km from Kolkata by road, a drive of a few hours. We therefore combine visits where we can and plan deliveries from our Tangra workshop in as few trips as the scope allows. Delivery within 45 days of design sign-off and the 10-year warranty apply to the agreed scope.',
    briefs: [
      'Fitting out a transferred engineer’s flat quickly with practical storage, a modular kitchen and a bedroom that is easy to maintain.',
      'Corrosion-aware kitchens with stainless hardware and sealed edges for a home close to the estuary.',
      'Making a shift-worker\u2019s bedroom dark and quiet for daytime sleep with blackout curtains, a wardrobe and a tidy bedside setup.',
      'Building a full family interior in a new independent house in Durgachak or Sutahata.',
    ],
    style:
      'Clean, durable and low-maintenance. Haldia suits simple, hard-wearing surfaces, light colours that reflect daylight, and hardware picked for salt air. Decoration stays modest so the home is easy to keep fresh through humid months.',
    landmarks: ['Haldia Dock Complex'],
    localities: [
      'Durgachak',
      'Haldia Township',
      'Haldia Port Area',
      'Sutahata',
      'Brajalalchak',
    ],
    faqs: [
      {
        question: 'Will salt air damage new modular furniture?',
        answer:
          'It can if the wrong materials are used. We specify moisture-resistant boards, sealed edges and corrosion-resistant hardware for homes near the estuary. Good ventilation inside wardrobes also helps, and a yearly wipe-down of hinges and channels keeps them moving.',
      },
      {
        question: 'I live in company housing. Can you work within its rules?',
        answer:
          'Yes, within what your housing office allows. In rented township flats we usually keep to loose or bolt-on storage, a modular kitchen where fitting is permitted and surface finishes, and we avoid anything that needs breaking walls.',
      },
      {
        question: 'Will you travel for a smaller job?',
        answer:
          'Haldia is a long day trip from Kolkata, so we try to combine measurement and a design review into one visit and confirm access and lift or stair details beforehand. Delivery is within 45 days of design sign-off for the agreed scope.',
      },
      {
        question: 'Can I get a quick fit-out for a short posting?',
        answer:
          'Yes. If you will be in Haldia for a limited time, we can scope a smaller package such as a kitchen and wardrobes, and give an itemised estimate for it. We still include the free consultation, measurement and 3D visualisation before you commit.',
      },
    ],
  },
  kharagpur: {
    summary:
      'Kharagpur is a railway junction town in Paschim Medinipur that is also home to IIT Kharagpur, the first of the IITs. Its red laterite soil, railway settlements and large green campus set it apart from a typical market town.',
    housing:
      'Housing here follows the institutions. The railway has its own colonies of older quarters, the IIT campus has faculty residences, and the rest of the town is made of independent houses and small apartment buildings in areas such as Inda, Gole Bazar and Nimpura. Interior work includes refits of long-held family houses, flats for academics and staff, and rented rooms for students.',
    conditions:
      'Summers are hot and dry and the monsoon is heavy, so older ground-floor walls can show damp at the base after the rains. Colony quarters often have high ceilings and large windows that help ventilation, but their flooring and wiring may be dated. Dust from the dry months settles on open shelving.',
    logistics:
      'Kharagpur lies roughly 115 to 120 km from Kolkata, reached by rail and by road, and the Kharagpur-Kolkata route is the one our team and deliveries take. Visits are planned in advance, modular units are built in our Tangra workshop, and we plan deliveries in as few trips as the scope allows. Delivery is within 45 days of design sign-off.',
    briefs: [
      'A faculty or staff residence where a spare room becomes a study with shelving for books and a proper desk.',
      'Updating a railway-era quarter with a modular kitchen and fresh storage, within the limits of what the landlord permits.',
      'Fitting out a family house in Inda or Gole Bazar with wardrobes, a TV unit and a dining corner.',
      'A flat for a researcher or visiting professional that works as a quiet, well-lit workspace and bedroom.',
    ],
    style:
      'Calm and studious. Kharagpur interiors suit clear task lighting, strong shelving and neutral colours that do not tire the eye. Where ceilings are high and windows are large, we keep them open and let the furniture sit low.',
    landmarks: ['IIT Kharagpur', 'Kharagpur Railway Station'],
    localities: [
      'IIT Kharagpur Campus',
      'Inda',
      'Gole Bazar',
      'Talbagicha',
      'Hijli',
      'Nimpura',
    ],
    faqs: [
      {
        question: 'Can you design for a railway or campus quarter?',
        answer:
          'Yes, subject to the estate office. Campus and railway quarters tend to have fixed layouts, so we work with wall-to-wall shelving and cabinets that can be taken apart, and good lighting.',
      },
      {
        question: 'Do you build study rooms and book storage?',
        answer:
          'We do. A desk, shelves and closed cabinets can be planned as one modular unit, with good task lighting. Because the units are made to measure, they fit the actual wall and window positions in your room rather than a standard size.',
      },
      {
        question: 'Can the design be reviewed without many trips?',
        answer:
          'Yes. Measurement is done on site, and reviews of the 3D visualisation can be done over video, so trips are kept for measurement, delivery and installation. Delivery is within 45 days of design sign-off for the agreed scope.',
      },
      {
        question: 'How do you handle damp in older houses?',
        answer:
          'Older houses on the ground floor can show damp at the base of external walls. We check this at measurement and keep any repair work as its own line in the estimate, so you decide whether to treat the wall before units go against it.',
      },
    ],
  },
};
