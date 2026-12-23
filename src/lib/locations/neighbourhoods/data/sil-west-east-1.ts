import type { NeighbourhoodData } from '../types';

/** Siliguri, west and east edges: Matigara, Bagdogra, Uttorayan, Kawakhali, Dagapur, Dabgram, Shaktigarh. */
export const SIL_WEST_EAST_1_NEIGHBOURHOODS: NeighbourhoodData[] = [
  {
    slug: 'matigara',
    name: 'Matigara',
    city: 'siliguri',
    zone: 'West Siliguri',
    summary:
      'Matigara lies on the western side of Siliguri, towards the airport road, and has grown quickly from a semi-rural stretch into a belt of apartment blocks, new houses and roadside shops serving families who want more space than the centre offers.',
    housingStock:
      'Much of what you see is recent: RCC apartment blocks of a few floors, builder-floor style houses and independent homes on family plots. Some older village-style houses remain between them. Wall quality, ceiling height and drainage can differ from one plot to the next, so we measure every home separately.',
    homes: [
      {
        type: 'Newer apartment-block flat',
        size: '850–1,300 sq ft (2–3 BHK)',
        note: 'Buyers collecting a bare-shell flat usually ask for a complete kitchen, wardrobes and a pooja corner in one coordinated package.',
      },
      {
        type: 'Independent family house',
        size: '1,500–2,600 sq ft (3–4 BHK)',
        note: 'Owners often finish one floor first and plan modular storage and kitchen so the upper floor can follow later.',
      },
      {
        type: 'Ground-floor home with shop frontage',
        size: '1,000–1,800 sq ft (2–3 BHK)',
        note: 'Families running a small business below ask for a separate, quieter living zone upstairs with a durable kitchen.',
      },
    ],
    briefs: [
      'Add a tall pantry unit to the kitchen of a bare-shell flat that must be fully usable on the day the family arrives.',
      'Plan wardrobes and a study desk for a house where children share a room now but may need separate rooms within a few years.',
      'Choose moisture-resistant boards for a ground-floor kitchen that stays damp through much of the monsoon.',
      'Design a shoe cabinet and a bench at a house entrance where muddy footwear is a daily problem in the rains.',
    ],
    access:
      'The main road carries heavy traffic towards the airport side, and some internal lanes are narrow. A truck may have to halt on the main road while units are carried in. Delivery windows are planned in advance, and any apartment association may set its own timings.',
    style:
      'Newer families here tend to like bright, simple rooms with light woods, clean handles and a bit of colour in one feature wall. Practical, easy-to-wipe finishes sit better than delicate ones, given the dust from busy roads and the damp of the rainy months.',
    landmarks: [],
    nearby: ['uttorayan', 'bagdogra', 'nbu'],
    faqs: [
      {
        question:
          'I am collecting an empty flat in Matigara. Can you fit it out fully?',
        answer:
          'Yes. Once we measure the flat and you sign off the design from the itemised estimate and 3D visualisation, delivery is planned within 45 days. Kitchen, wardrobes and other units are made in our Tangra workshop and trucked in, and our installation team travels to fit them.',
      },
      {
        question:
          'Will damp be a problem for wooden kitchen cabinets near Matigara?',
        answer:
          'It can be, in a humid region with heavy monsoons, so for kitchens and bathrooms we steer towards boards made for damp conditions and take care over every cut edge. During measurement we also look for leaks, seepage or wet walls, which are best fixed before any cabinetry goes in.',
      },
      {
        question:
          'You are based in Kolkata. How does a Matigara project actually run?',
        answer:
          'Design, estimate and visualisation are shared with you first. We then plan site visits in advance, because the team travels from Kolkata. Modular units come from our Tangra workshop by road, and the delivery date and installation visit are agreed together before production begins.',
      },
    ],
    geo: { lat: 26.705, lng: 88.37 },
  },
  {
    slug: 'bagdogra',
    name: 'Bagdogra',
    city: 'siliguri',
    zone: 'West Siliguri',
    summary:
      "Bagdogra, west of Siliguri, is where the region's airport stands and where many travellers arrive for Darjeeling, Sikkim and the hills. Around the airport and air force station are residential lanes, small markets and growing housing.",
    housingStock:
      'Homes range from older single-storey houses to newer two- and three-storey houses and small apartment blocks. Plots are often roomier than in central Siliguri, so owners may add a room or a floor over time. Because each house has grown differently, we measure and inspect every one before planning units.',
    homes: [
      {
        type: 'Older single-storey house',
        size: '1,000–1,600 sq ft (2–3 BHK)',
        note: 'Owners often ask for a refitted kitchen, new wardrobes and better storage while keeping the existing roofline and verandah.',
      },
      {
        type: 'Two-storey family house',
        size: '1,600–2,800 sq ft (3–4 BHK)',
        note: 'Families want a separate guest room for visiting relatives, plus a kitchen and dining area that suit larger gatherings.',
      },
      {
        type: 'Small apartment block flat',
        size: '800–1,200 sq ft (2–3 BHK)',
        note: 'Smaller households look for compact modular kitchens and built-in storage that make a modest flat feel organised.',
      },
    ],
    briefs: [
      'Create a guest bedroom with a wardrobe and luggage space for a house that often hosts relatives arriving by air.',
      'Add a modular kitchen to an older house while keeping the existing windows and a good flow to the verandah.',
      'Build a dining and display unit for a family that regularly entertains visitors passing through on the way to the hills.',
      'Plan a well-ventilated wardrobe with a raised base where woollens and bedding must stay dry through the rains.',
    ],
    access:
      'Roads are generally easier for trucks than in the dense centre, but land around the airport and the air force base may have access rules in some pockets. Please share your exact address early so we can plan routes and timings. Units arrive by road from Kolkata, and visits are scheduled ahead.',
    style:
      'Relaxed, airy interiors suit the roomier plots here: pale woods, simple lines and closed cabinets. Many owners like a few warm, traditional touches, such as a carved pooja unit, against calm walls and good daylight.',
    landmarks: ['Bagdogra Airport'],
    nearby: ['matigara', 'uttorayan'],
    faqs: [
      {
        question:
          'Does being near the airport affect delivery or installation?',
        answer:
          'It might, in some pockets, if access rules apply. We ask for your full address at the start and plan delivery and installation around any rules, so a truck from Kolkata is not held up on the day. Tell us if your lane has special entry conditions.',
      },
      {
        question:
          'Can you modernise an older Bagdogra house without rebuilding it?',
        answer:
          'In most cases yes. We can refit the kitchen, bathrooms and storage inside the existing rooms. Anything that touches walls, beams or the roof is a matter for a structural engineer, and in a high-seismic region we would ask you to consult one before such changes.',
      },
      {
        question:
          'Is it possible to see the finished design before I commit to the full work?',
        answer:
          'Yes. The consultation, site measurement, itemised estimate and 3D visualisation are free. A small booking token unlocks detailed design. You can compare the visualisation with the estimate and decide with the full picture before proceeding to production in our Tangra workshop.',
      },
    ],
    geo: { lat: 26.685, lng: 88.325 },
  },
  {
    slug: 'uttorayan',
    name: 'Uttorayan',
    city: 'siliguri',
    zone: 'West Siliguri',
    summary:
      'Uttorayan is a newer township on the north-western side of Siliguri, laid out with wider internal roads and regular plots, and chosen by families who want a calmer setting than the older town.',
    housingStock:
      'Plots and roads tend to be more regular than in older parts of Siliguri. Independent houses, low-rise apartment buildings and newer residential complexes sit side by side, and many owners fit interiors gradually, often beginning with the kitchen and bedrooms. Because buildings here are comparatively recent, owners are often finishing bare or lightly fitted flats and houses rather than undoing earlier work.',
    homes: [
      {
        type: 'Independent house on a regular plot',
        size: '1,400–2,400 sq ft (3–4 BHK)',
        note: 'Storage that runs across floors and a kitchen able to handle both everyday meals and larger family gatherings are common requests.',
      },
      {
        type: 'Low-rise apartment',
        size: '900–1,400 sq ft (2–3 BHK)',
        note: 'Working couples ask for efficient wardrobes, a compact study corner and a kitchen that is easy to keep clean.',
      },
      {
        type: 'Newer gated-complex flat',
        size: '1,100–1,700 sq ft (3 BHK)',
        note: 'Buyers often want a complete turnkey fit-out that matches the building and respects its association rules.',
      },
    ],
    briefs: [
      'Fit a fold-away desk and shelving in a spare bedroom so a couple who work remotely can close the workday at night.',
      'Fit full-height wardrobes in a house with wide rooms, using sliding shutters so the rooms are not crowded.',
      'Add a breakfast counter in a flat whose living space cannot fit a separate dining table.',
      'Install a TV wall unit with concealed wiring in a living room that opens onto a balcony.',
    ],
    access:
      'Roads inside the township are usually wider than in the old town, which makes truck access easier, though specific lanes and gates vary. Where a complex or association exists, it may require permission, approved working hours and a deposit for lift or common-area use. We check these rules at the site visit and plan delivery from Kolkata around them.',
    style:
      'Clean, contemporary interiors suit the ordered feel of the township: matte laminates, neutral palettes and tidy, handle-light storage. Families often add a single warm feature, such as a wood-toned wall panel, to keep otherwise plain rooms from feeling cold.',
    landmarks: [],
    nearby: ['matigara', 'bagdogra', 'nbu'],
    faqs: [
      {
        question:
          'Do I need permission from my association before interior work in Uttorayan?',
        answer:
          'In many gated complexes and apartment buildings, yes, though rules differ from one to another. Associations may set working hours, restrict noisy work or ask for a deposit. Please check with yours before work begins, and share the rules with us so we can plan the schedule properly.',
      },
      {
        question:
          'Can you design for a family that will fit out rooms in stages?',
        answer:
          'That works well. We design the whole home once, then produce and install it in phases, such as the kitchen first and bedrooms later. Because the estimate is itemised, you can see what each stage involves and plan around your budget and timeline.',
      },
      {
        question:
          'How do you keep delivery on schedule when units travel from Kolkata?',
        answer:
          'We aim for delivery within 45 days of design sign-off and agree transport and installation dates in advance. Units are finished in Tangra before the long road trip, so we ask you to confirm measurements and finishes first; changes after production starts can delay everything.',
      },
    ],
  },
  {
    slug: 'kawakhali',
    name: 'Kawakhali',
    city: 'siliguri',
    zone: 'East Siliguri',
    summary:
      'Kawakhali is a residential locality in eastern Siliguri, close to Dagapur and Dabgram, with independent houses and a growing number of small apartment blocks.',
    housingStock:
      'Independent houses lead the mix, with small apartment buildings appearing among them. Older homes are often one or two storeys that were extended as families grew, so finish quality can change from room to room. Where an extra floor was added later for children or tenants, we check the wiring and walls floor by floor before planning units.',
    homes: [
      {
        type: 'Extended family house',
        size: '1,500–2,800 sq ft (3–5 BHK)',
        note: 'Households with several generations ask for private bedrooms, shared living areas and a kitchen that serves a large table.',
      },
      {
        type: 'Newer small-block flat',
        size: '800–1,250 sq ft (2–3 BHK)',
        note: 'First-time owners often ask for kitchen, wardrobes and a simple living-room unit planned together as one package.',
      },
      {
        type: 'Rented upper-floor unit',
        size: '600–1,000 sq ft (1–2 BHK)',
        note: 'Landlords ask for durable, easy-to-clean fittings that survive tenants changing every year or two.',
      },
    ],
    briefs: [
      'Fit a large dining table area and a double-width kitchen for a joint family that eats together every evening.',
      'Make an upper-floor rental flat tenant-ready with sturdy wardrobes, a simple kitchen and wipe-clean finishes.',
      'Add a separate storage room to a house with a long, narrow plot where the passage wastes space.',
      'Repair and replace laminates in older rooms where the wall feels damp, once the cause has been found and fixed.',
    ],
    access:
      'Some lanes are narrow and rough at the edges, and after heavy rain a few may turn muddy or hold water, which can hold up a truck. We look at the approach road when we measure. Where a building has no lift, we plan extra hands for carrying units to upper floors.',
    style:
      'Practical, durable interiors work best: moisture-resistant boards, simple shutters and light colours that make rooms feel larger. Families here often prefer a plain, tidy look, with room to add decor over the years rather than a heavily themed design.',
    landmarks: [],
    nearby: ['dagapur', 'dabgram'],
    faqs: [
      {
        question:
          'My lane gets waterlogged in the rains. Can you still deliver and install?',
        answer:
          'Yes, with planning. At the measurement visit we study the approach road and try to book delivery outside the wettest weeks. If a truck cannot reach the door, units can be carried in from where it can stop, and we would note that in the plan.',
      },
      {
        question: 'Can you furnish a rented flat on a tight budget?',
        answer:
          'A simpler package is possible, with sturdy, easy-to-clean fittings and no decorative extras. Items can be dropped or added line by line in the estimate. The free consultation and site measurement help us size the work to what the flat really needs.',
      },
      {
        question:
          'Is the 10-year warranty valid for homes this far from your workshop?',
        answer:
          'The 10-year warranty covers modular components and workmanship wherever we install them, including Siliguri. Any service visit is booked ahead, as the crew comes from Kolkata. Damage from standing water or structural movement is a building matter, so please keep the premises dry.',
      },
    ],
  },
  {
    slug: 'dagapur',
    name: 'Dagapur',
    city: 'siliguri',
    zone: 'East Siliguri',
    summary:
      'Dagapur is a developing residential area on the eastern side of Siliguri, where newer houses are going up beside older ones and open ground, and apartment buildings are beginning to appear.',
    housingStock:
      'Housing is a mix of older village-style houses, newly built independent homes and some apartment buildings. Some owners build in phases, so one house may have a finished ground floor and a bare upper floor. Ground levels differ from plot to plot, so we ask about past water entry and check walls for damp before any woodwork goes in.',
    homes: [
      {
        type: 'Phase-built independent house',
        size: '1,200–2,200 sq ft (3–4 BHK)',
        note: 'Owners ask us to plan the full interior once, then deliver kitchen, wardrobes and living-room units in separate stages.',
      },
      {
        type: 'Older village-style house',
        size: '900–1,500 sq ft (2–3 BHK)',
        note: 'Families usually want a new kitchen, bathroom refit and secure storage without rebuilding the whole house.',
      },
      {
        type: 'New apartment unit',
        size: '750–1,150 sq ft (2–3 BHK)',
        note: 'Young households ask for a compact, modern layout with well-planned cabinets and a bright living area.',
      },
    ],
    briefs: [
      'Plan the whole home on paper, then fit just the kitchen and master bedroom now, leaving the rest for later.',
      'Lift kitchen cabinets off the floor on a plot where floor water has been a past concern.',
      'Replace old open shelving in a village-style house with closed storage that keeps out dust and insects.',
      'Fit a pooja and storage unit near the main room for a household that wants a dedicated prayer space.',
    ],
    access:
      'Roads into newer pockets may be unfinished, so a truck might have to park some distance away. We check the exact approach beforehand and may bring units in smaller loads. Dates are fixed with you well in advance because the crew travels from Kolkata.',
    style:
      'Simple, honest interiors suit these homes: warm wood tones, clear storage and a few well-chosen finishes rather than heavy decoration. Many owners like to keep the main room open and bright, and to leave space for furniture they already own and value.',
    landmarks: [],
    nearby: ['kawakhali', 'dabgram', 'shaktigarh'],
    faqs: [
      {
        question:
          'Can I get a complete design now but build in stages as money allows?',
        answer:
          'Yes, that is a common way to plan a home. We prepare a full design and itemised estimate, then break production into stages such as kitchen first. Each stage fits the overall plan, so later units match what is already installed rather than looking added on.',
      },
      {
        question: 'My plot is low and floods sometimes. What do you advise?',
        answer:
          'Drainage should be sorted first, and that is work for your builder or contractor. For interiors we favour moisture-resistant boards and sealed edges, and we can keep cabinet bases clear of the floor where the design allows. We cannot promise a flood-proof kitchen, so fix water entry before woodwork is fitted.',
      },
      {
        question:
          'Can you work in a house where only part of the building is finished?',
        answer:
          'Often, yes. We measure the finished rooms, note what is still bare, and plan the units so that later work does not disturb what is already installed. We would also ask you to tell us about any pending civil work, since dust and plastering can damage new finishes.',
      },
    ],
  },
  {
    slug: 'dabgram',
    name: 'Dabgram',
    city: 'siliguri',
    zone: 'East Siliguri',
    summary:
      'Dabgram sits in east Siliguri, along the road towards Jalpaiguri, and mixes homes with small businesses and roadside shops on a corridor busy with commercial vehicles.',
    housingStock:
      'Buildings here include independent houses, mixed-use buildings with a shop or workshop below and living rooms above, and newer apartment blocks. Some households live above the business, so one building can serve as both home and workplace. Extra floors are often added as a household grows, which means finishes can differ from one level to the next.',
    homes: [
      {
        type: 'Shop-below, home-above building',
        size: '1,200–2,200 sq ft (3–4 BHK upstairs)',
        note: "Families want the shop's comings and goings kept off the stairs and out of the upstairs rooms, with a kitchen and storage planned for daily life.",
      },
      {
        type: 'Independent family house',
        size: '1,400–2,600 sq ft (3–4 BHK)',
        note: 'Owners want durable finishes and plenty of closed storage, since dust from nearby road traffic settles quickly.',
      },
      {
        type: 'Newer apartment flat',
        size: '850–1,300 sq ft (2–3 BHK)',
        note: 'Buyers look for a complete fit-out that makes a new flat ready for family life without separate contractors.',
      },
    ],
    briefs: [
      'Plan closed shutters throughout a first-floor home above a shop, so road dust stays out of the shelves and clothes.',
      'Fit a small office nook in the family area for an owner who handles accounts or orders from home in the evenings.',
      'Choose a strong chimney and wipe-clean surfaces for a busy family kitchen where several people cook through the day.',
      'Create a guest sitting zone near the entrance so business visitors do not pass through the private rooms.',
    ],
    access:
      'Main roads carry heavy goods traffic, so a truck may find it hard to stop in daytime, and we usually plan unloading for quieter hours. Where the entrance is shared with a shop, we measure the doorway and staircase before units are cut.',
    style:
      'Hardwearing, low-maintenance interiors fit best: laminates and sealed surfaces that wipe clean, simple lines and strong hardware. Warm, welcoming living rooms matter to families who receive visitors, so a tidy sofa wall and good lighting often become the focal point.',
    landmarks: [],
    nearby: ['dagapur', 'kawakhali', 'shaktigarh'],
    faqs: [
      {
        question:
          'Can you design the home part of a building that also has a shop?',
        answer:
          'We design only the residential rooms, and we can plan the entrance, stairs and storage so family life stays separate from the business. Please tell us the shop hours and how customers or staff move through the building, since that affects noise and delivery timing.',
      },
      {
        question:
          'Our flat is above a shop with a steep stair. Can large units still reach us?',
        answer:
          'We measure the staircase first and size or split panels so they can be carried up safely. Larger items, such as a full-height wardrobe, may be assembled in the room itself. This is one reason we ask for site measurement before final production.',
      },
      {
        question:
          'Is road dust a real problem for the finish of modular furniture?',
        answer:
          'Dust settles on everything near a busy road, but closed shutters, sealed edges and wipe-clean laminates keep it manageable. We would avoid open shelves in bedrooms and kitchens here, and we can talk through the options at consultation.',
      },
    ],
  },
  {
    slug: 'shaktigarh',
    name: 'Shaktigarh',
    city: 'siliguri',
    zone: 'East Siliguri',
    summary:
      'Shaktigarh is a mixed residential and commercial locality on the east side of Siliguri, where older family houses and newer apartment buildings stand close together.',
    housingStock:
      'Older independent houses stand beside newer RCC buildings, some of which replaced or extended family homes. Several households may share one building across floors. Because each floor may have been renovated at a different time, wiring, plumbing and damp patterns can differ between levels, and we inspect each part separately.',
    homes: [
      {
        type: 'Multi-generation family house',
        size: '1,600–3,000 sq ft (4–5 BHK)',
        note: 'Families ask for separate private bedrooms on each floor and one shared kitchen and dining space that suits everyone.',
      },
      {
        type: 'Divided-plot apartment building flat',
        size: '850–1,300 sq ft (2–3 BHK)',
        note: 'Owners ask for efficient storage and a modern kitchen that makes a modest flat feel complete.',
      },
      {
        type: 'Older house upper floor',
        size: '800–1,400 sq ft (2–3 BHK)',
        note: 'Younger family members, taking over an upper floor, ask for a fresh refit with new bathrooms and updated electrics.',
      },
    ],
    briefs: [
      'Give a married son his own floor in the family house with a compact kitchen, wardrobes and a separate entry.',
      'Rebuild bathroom and kitchen walls in an older flat where pipes have been repaired many times and tiles no longer match.',
      'Combine two small rooms into a larger living area with storage along one wall, once a structural engineer has approved.',
      'Fit sturdy pantry storage with deep shelves for a large household that stocks up on groceries.',
    ],
    access:
      'Streets near the busier stretches can be crowded, especially in the evening, so a truck may need to wait or unload nearby. Older houses may have tight staircases, so we check the route on the measurement visit and plan transport from Kolkata and installation so units reach the right floor safely.',
    style:
      'Warm neutrals, durable laminates and well-organised storage suit shared family homes. Where older doors, windows or a pooja space are being kept, new units can be chosen to sit comfortably beside them.',
    landmarks: [],
    nearby: ['dabgram', 'dagapur'],
    faqs: [
      {
        question:
          'We share a house across floors. Can each floor be designed separately?',
        answer:
          'One estimate can cover the whole house, or each family can have its own, with separate kitchen, wardrobes and finishes. We recommend agreeing shared items, such as stairs and the entrance, between relatives first so the designs fit together.',
      },
      {
        question:
          'Is it safe to remove a wall in an old house to make a bigger room?',
        answer:
          'That depends on whether the wall carries load, and we cannot decide that. In a high-seismic region you should have a structural engineer inspect the building before any wall is touched. If the engineer approves, we can then design storage and finishes around the new opening.',
      },
      {
        question: 'Can you match new units to the older doors in our house?',
        answer:
          'Usually. We can choose wood tones and handle styles that sit comfortably beside older doors and windows, and the 3D visualisation lets you see the result first. An exact match with old, aged timber is hard, so a complementary look usually works better than copying.',
      },
    ],
  },
];
