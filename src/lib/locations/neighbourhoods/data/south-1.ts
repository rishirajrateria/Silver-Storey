import type { NeighbourhoodData } from '../types';

/** South Kolkata, first batch: the older residential core around the lakes and Alipore. */
export const SOUTH_1_NEIGHBOURHOODS: NeighbourhoodData[] = [
  {
    slug: 'ballygunge',
    name: 'Ballygunge',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Ballygunge sits in the south of the city around Gurusaday Road, Gariahat Road and Ballygunge Circular Road. It is an established, tree-lined address with old houses, long-standing schools and many apartment blocks.',
    housingStock:
      'The area has a mix of pre-Independence independent houses, mid-century low-rise apartment blocks and newer buildings that have replaced old plots. Older flats often belong to families who have lived there for decades, so owners tend to renovate rather than start from nothing. Larger plots are frequently redeveloped into smaller buildings, which means a newer flat may sit right beside a house built generations earlier.',
    homes: [
      {
        type: 'Older low-rise apartment',
        size: '900–1,400 sq ft (2–3 BHK)',
        note: 'Owners usually want a full refit of kitchen and bathrooms while keeping the existing room layout and high ceilings.',
      },
      {
        type: 'Redeveloped boutique building flat',
        size: '1,300–2,200 sq ft (3–4 BHK)',
        note: 'These buyers ask for complete turnkey interiors, often with a separate dining zone and dressing areas.',
      },
      {
        type: 'Independent family house floor',
        size: '1,500–2,800 sq ft (3–4 BHK)',
        note: 'Families ask us to modernise one floor at a time, keeping older features such as tall doors or timber windows.',
      },
    ],
    briefs: [
      'Replace worn kitchen cabinets in an old flat with moisture-resistant modular units, while keeping the original room layout and tall windows.',
      'Add wardrobes and a study corner to a 3 BHK for a joint family with a grown-up child back from college.',
      'Refit old bathrooms, where plumbing is often exposed, with concealed lines and fresh waterproofing before any new fixtures go in.',
      'Fit a pooja unit and a crockery display in a living room that still has a high ceiling and a large original window.',
    ],
    access:
      'Many roads here are narrow and lined with parked cars, so check where a delivery vehicle can stand before dates are fixed. Older buildings may have small lifts or none, which affects how long panels take to move upstairs. Societies often ask for permission before drilling or noisy work, and some limit working hours. We confirm all of this at the site visit.',
    style:
      'Residents here often like a calm, layered look: warm woods, soft whites and a few darker accents that sit well with older architecture. Clean modular storage with classic handles works better than very glossy, ultra-modern finishes in these rooms.',
    landmarks: ['Birla Mandir', 'Ballygunge Science College'],
    nearby: [
      'gariahat',
      'bhowanipore',
      'southern-avenue',
      'lake-gardens',
      'park-street',
    ],
    faqs: [
      {
        question:
          'Can you renovate a flat in an old Ballygunge building without damaging the structure?',
        answer:
          'Yes, within limits. At the site measurement we check wall condition, damp patches and wiring, then plan around them. Interior work stays within the existing structure, and any structural question is for your society and a structural engineer to decide.',
      },
      {
        question: 'How do you handle deliveries on narrow Ballygunge roads?',
        answer:
          'Small vehicles bring the panels from our Tangra workshop when needed. We plan delivery time around local traffic and any society restrictions, and check lift size at the site measurement. Please tell us early if parking or entry gates limit when a vehicle can stop.',
      },
      {
        question:
          'Do you take up work in redeveloped flats as well as older ones?',
        answer:
          'Yes. A newly handed-over flat usually needs a full turnkey plan, since it arrives bare. An older flat often needs a refit with some repairs first. Both start with a free consultation and a site measurement, followed by an itemised estimate and a 3D visualisation, then delivery within 45 days of design sign-off.',
      },
    ],
    geo: { lat: 22.527, lng: 88.364 },
    pin: ['700019'],
  },
  {
    slug: 'alipore',
    name: 'Alipore',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Alipore lies in the south-west of central Kolkata, beside the Alipore Zoological Garden and the National Library. It is a quiet, green district of large old plots, official residences and a few apartment blocks.',
    housingStock:
      'Alipore has larger plots than most of the city. You find colonial-era bungalows, old family mansions, government quarters and a growing number of newer apartment buildings on divided plots. Many homes are held by families across several generations, so a single house can contain more than one household. Because the area is leafy and low-density, many plots still hold one or two houses, and renovation of existing homes is common.',
    homes: [
      {
        type: 'Old bungalow or mansion floor',
        size: '2,000–4,000 sq ft (3–5 BHK)',
        note: 'Owners want sensitive upgrades: modern kitchens and bathrooms inside rooms that keep their old proportions.',
      },
      {
        type: 'Newer boutique apartment',
        size: '1,400–2,400 sq ft (3–4 BHK)',
        note: 'Buyers usually want turnkey interiors with generous wardrobes, a home office and a family lounge.',
      },
      {
        type: 'Older cooperative flat',
        size: '1,000–1,600 sq ft (2–3 BHK)',
        note: 'These owners ask for updated kitchens, replacement of tired wardrobes and better storage in small bedrooms.',
      },
    ],
    briefs: [
      'Convert an old bungalow floor into a modern three-bedroom home while leaving the high ceilings and original floors visible.',
      'Design a large, ventilated modular kitchen in an old house where the original kitchen was small and closed off.',
      'Fit wardrobes and a work-from-home study into a flat in a newer apartment building on a divided plot.',
      'Refresh a joint-family flat with separate storage for each household and one shared dining and living area.',
      'Replace worn wooden almirahs with built-in storage that follows the walls of an older, irregular room.',
    ],
    access:
      'Roads near Alipore are often wide but some residential lanes are narrow, and many properties sit behind gates with security. Older houses may have long staircases and no lift, so we plan how large panels are carried up. Parking for work vehicles is often easier here than in dense neighbourhoods, but some buildings need prior permission. Please check with your owner or society.',
    style:
      'The district suits understated, timeless interiors: warm timber, textured fabrics, and quiet colours that sit well with large windows and old floors. Our work here leans toward clean storage and simple joinery rather than heavy ornament.',
    landmarks: ['Alipore Zoological Garden', 'National Library'],
    nearby: ['new-alipore', 'bhowanipore', 'kalighat'],
    faqs: [
      {
        question:
          'Can you work on a large old Alipore house with several rooms to renovate?',
        answer:
          'Yes. For a big house we usually divide the job into phases, such as kitchen and bathrooms first, bedrooms after. This lets families stay in part of the house. At the free site measurement we map each room, list repairs needed and give an itemised estimate before anything starts.',
      },
      {
        question:
          'Will older walls and high ceilings affect the storage design?',
        answer:
          'They shape it. Tall ceilings let us add loft storage above wardrobes, and thick old walls can take shallow niches. Custom-cut panels made in Tangra follow irregular wall lines. We measure each room carefully, because older homes rarely have perfectly square corners.',
      },
      {
        question: 'What about damp in older Alipore homes?',
        answer:
          'Old walls often carry seepage, so we check for it at the site visit. We recommend fixing the source first, and we use moisture-resistant boards and proper edge sealing for cabinets. Furniture is also kept slightly off damp walls. Cabinets and workmanship carry our 10-year warranty on modular components.',
      },
    ],
    geo: { lat: 22.533, lng: 88.33 },
    pin: ['700027'],
  },
  {
    slug: 'new-alipore',
    name: 'New Alipore',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'New Alipore is a planned residential area in the south-west of Kolkata, laid out in lettered blocks of straight roads. It is known for family homes, schools, colleges and a steady, middle-class neighbourhood feel.',
    housingStock:
      'The neighbourhood was laid out as a planned colony and is largely made up of independent houses built in the second half of the twentieth century, many now with upper floors let out or shared among relatives. Apartment buildings have been replacing older houses on plots, so the street may show a mix of two-storey homes and newer blocks. Ownership is usually long term and family-based.',
    homes: [
      {
        type: 'Independent house with upper floors',
        size: '1,200–2,400 sq ft (2–4 BHK per floor)',
        note: 'Families often ask for one floor to be refitted completely while others stay as they are.',
      },
      {
        type: 'New apartment on a redeveloped plot',
        size: '1,000–1,700 sq ft (2–3 BHK)',
        note: 'Buyers want turnkey interiors with efficient storage and a proper balcony or utility area.',
      },
      {
        type: 'Older owner flat',
        size: '800–1,200 sq ft (2 BHK)',
        note: 'Owners are often updating a kitchen and bathrooms while adding a wardrobe and a small study.',
      },
    ],
    briefs: [
      'Refit one floor of a family house for a married child, with separate kitchen and bathrooms but shared main entry.',
      'Create a study corner and extra storage in a 2 BHK for a household with school-going children.',
      'Replace an old narrow kitchen with a modular L-shaped layout and a tall unit for provisions.',
      'Fit wardrobes in a bedroom with an older built-in alcove, using the alcove as part of the design rather than boxing it out.',
    ],
    access:
      'Roads follow a block pattern and are mostly straight, which helps vehicles find the right gate. Many streets get busy during school hours, so we usually avoid delivering at those times. Independent houses may have narrow gates or stairs that limit large panels, while newer apartments typically have lifts. Check with your building about lift timings and any limits on work hours.',
    style:
      'Homes here suit practical, bright interiors with dependable storage, durable laminates and easy-to-clean finishes. Light colours and simple handles help older rooms look larger, and the design can stay flexible as families change.',
    landmarks: ['New Alipore College', 'Majerhat railway station'],
    nearby: ['alipore', 'behala', 'bhowanipore', 'kalighat'],
    faqs: [
      {
        question:
          'Can you work on one floor of a New Alipore house while the family lives on another?',
        answer:
          'Yes. We plan the job floor by floor, set dust and noise limits with you, and keep a clear path from the gate for deliveries. We cannot make the work silent, but cutting happens mostly in our Tangra workshop, so on-site time is shorter than people expect.',
      },
      {
        question:
          'Do older houses here need wiring or plumbing checks before interiors?',
        answer:
          'Often, yes. Houses from several decades ago may have old wiring and concealed pipes that should be checked before any new kitchen or wardrobe goes in. We note what we see at the site measurement and tell you plainly what to fix first, so nothing new is built over a problem.',
      },
      {
        question:
          'Is it better to renovate an older flat or move to a new building?',
        answer:
          'That is your call. An older flat may need repairs before interiors, while a new one arrives bare and needs full interiors. Our free consultation and itemised estimate show the interior cost either way, so you can compare with real numbers.',
      },
    ],
    geo: { lat: 22.515, lng: 88.335 },
    pin: ['700053'],
  },
  {
    slug: 'bhowanipore',
    name: 'Bhowanipore',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      "Bhowanipore is an old, densely lived-in part of south-central Kolkata near Elgin Road, Asutosh Mukherjee Road and Netaji Bhawan. It has long-standing families, clinics, schools and some of the city's older lanes.",
    housingStock:
      'Houses here range from old family homes that have been divided among relatives, to mid-century apartment buildings and a growing number of newer blocks on rebuilt plots. Many flats are in buildings several decades old with shared walls, narrow staircases and compact rooms. Because ownership is often joint and long-held, renovations are usually carried out within existing layouts rather than by moving walls.',
    homes: [
      {
        type: 'Old family flat in a shared building',
        size: '700–1,200 sq ft (2–3 BHK)',
        note: 'Owners ask for smarter storage and a refreshed kitchen without disturbing neighbours or the building structure.',
      },
      {
        type: 'Mid-century apartment',
        size: '900–1,500 sq ft (2–3 BHK)',
        note: 'Families want wardrobes, a pooja unit and modern bathrooms inside the existing floor plan.',
      },
      {
        type: 'Newer apartment on a rebuilt plot',
        size: '1,100–1,800 sq ft (3 BHK)',
        note: 'Buyers ask for complete interiors with a good-sized kitchen and a compact home office.',
      },
    ],
    briefs: [
      'Fit space-saving wardrobes in a compact bedroom of an old flat where the room cannot be enlarged.',
      'Rebuild a narrow kitchen into a clean modular layout with proper exhaust and tall storage along one wall.',
      'Create a combined pooja and storage unit in a small living room without blocking light from the only window.',
      'Redo bathrooms in an older building with fresh waterproofing and concealed fittings while keeping the original floor drainage points.',
    ],
    access:
      'Lanes can be tight and traffic builds up at busy hours and near market stretches, so delivery timing matters. Many older buildings have stairs only, which affects how large pieces are carried. In shared buildings, neighbours may be sensitive to noise, so ask your society for working hours and any permission rules before work starts.',
    style:
      'Compact rooms call for light colours, slim handles and storage that goes up to the ceiling. In older flats, simple finishes with warm wood tones tend to feel more at home than very dark or heavily glossy schemes.',
    landmarks: ['Netaji Bhawan', 'Jadu Babur Bazar'],
    nearby: ['alipore', 'kalighat', 'rashbehari', 'ballygunge'],
    faqs: [
      {
        question: 'Can you fit modular storage in small Bhowanipore rooms?',
        answer:
          'Yes. Our workshop cuts panels to the measured size, so wardrobes can follow uneven walls and fit into narrow rooms. We use full-height units, sliding or hinged shutters depending on door clearance, and keep the design simple so the room does not feel crowded.',
      },
      {
        question:
          'How do you manage work in a building where neighbours share walls?',
        answer:
          "We try to keep drilling and cutting short and ask you to check the society's rules on working hours. Because panels are made in Tangra, noisy on-site work is limited to fitting. A site visit helps us plan the sequence to disturb neighbours as little as possible.",
      },
      {
        question: 'Can stairs-only access delay interior work here?',
        answer:
          'It can slow carrying, but it does not stop the work. We check the stair width and turns at the site measurement and send panels in sizes that can be carried. Very large pieces are assembled on site. Telling us early about narrow stairs lets us plan accordingly.',
      },
    ],
    geo: { lat: 22.536, lng: 88.347 },
    pin: ['700025'],
  },
  {
    slug: 'southern-avenue',
    name: 'Southern Avenue',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Southern Avenue is a long, tree-shaded road in south Kolkata running beside Rabindra Sarobar. The surrounding streets are known for walkers, clubs, schools and a calm, residential character close to the lake.',
    housingStock:
      'Housing near Southern Avenue is a combination of independent houses, older cooperative apartments and newer mid-rise blocks, many facing the road or the lake side. Homes on the avenue itself can be older and larger, while side lanes have a denser mix of flats. With the greenery and lake close by, many homes get plenty of natural light, and some owners find damp a recurring concern.',
    homes: [
      {
        type: 'Older apartment near the lake',
        size: '1,000–1,600 sq ft (2–3 BHK)',
        note: 'Owners ask for moisture-aware storage and updated bathrooms in flats with large windows.',
      },
      {
        type: 'Independent house floor',
        size: '1,500–2,600 sq ft (3–4 BHK)',
        note: 'Families usually want a modern kitchen and bedrooms while preserving the airy feel of the older rooms.',
      },
      {
        type: 'Newer mid-rise flat',
        size: '1,200–1,900 sq ft (3 BHK)',
        note: 'Buyers ask for turnkey interiors, with a balcony seating area and a compact study.',
      },
    ],
    briefs: [
      'Design wardrobes with ventilated backs for a bedroom on the lake side, where damp air can affect plain boards.',
      'Create a living area that makes the most of tall windows, with low storage along the lower wall.',
      'Rebuild a kitchen in an older flat with water-resistant carcasses and a proper chimney connection.',
      'Add a balcony reading corner with storage underneath for a flat that faces the tree-lined road.',
    ],
    access:
      'The avenue is a busy through road with traffic that varies through the day, so deliveries are best planned outside peak hours. Parking for work vehicles on the main stretch can be limited; side lanes may be tighter. Many apartment buildings have lifts, though sizes differ. Check society rules for work hours and lift use.',
    style:
      'A light, open look suits homes with lake-facing windows. Natural wood finishes, pale walls and simple, moisture-tolerant joinery keep rooms bright and practical, while heavy dark panelling tends to feel too closed in here.',
    landmarks: ['Rabindra Sarobar', 'Lake Market', 'Calcutta Rowing Club'],
    nearby: [
      'gariahat',
      'lake-gardens',
      'dhakuria',
      'rashbehari',
      'ballygunge',
    ],
    faqs: [
      {
        question: 'Does living near the lake mean I need special materials?',
        answer:
          'Damp can be a concern in some lakeside homes, so moisture-resistant boards are worthwhile in wardrobes and kitchens. We use water-resistant plywood or board, sealed edges and ventilated wardrobe backs where needed. These details matter more than the look of the finish, and they are included in our itemised estimate.',
      },
      {
        question: 'Can you plan interiors around large windows and balconies?',
        answer:
          'Yes. We keep tall storage away from the window wall where possible so light is not blocked, and use low units or window seats instead. Covered balconies get weather-tolerant finishes, and we do not fit board furniture on an open balcony. We check each opening at the site measurement.',
      },
      {
        question: 'Is delivery difficult on Southern Avenue?',
        answer:
          'The main road gets busy and stopping space may be limited, so we aim for quieter times of day and confirm access with your building first. Panels are made at our Tangra workshop and arrive pre-cut, so fitting does not need long stretches of vehicle parking.',
      },
    ],
    geo: { lat: 22.51, lng: 88.353 },
  },
  {
    slug: 'gariahat',
    name: 'Gariahat',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Gariahat is a busy south Kolkata crossing known for its street market and shops, set within a residential belt of flats along Gariahat Road, Dover Lane and the lanes towards Ballygunge.',
    housingStock:
      'Residential life here is tightly packed. Buildings around the crossing are mostly apartment blocks of different decades, with older family flats above shops and in side lanes, and newer mid-rise buildings on rebuilt plots. Many flats are compact, and ownership often stays within the same family for years. Residents live close to shops, schools and transport, so convenience matters more than large floor plans.',
    homes: [
      {
        type: 'Compact older flat',
        size: '600–1,000 sq ft (1–2 BHK)',
        note: 'Owners want clever storage and bright finishes to make small rooms feel less crowded.',
      },
      {
        type: 'Family apartment in a side lane',
        size: '900–1,400 sq ft (2–3 BHK)',
        note: 'Families ask for a modernised kitchen, wardrobes in every bedroom and a pooja corner.',
      },
      {
        type: 'Newer mid-rise apartment',
        size: '1,100–1,700 sq ft (3 BHK)',
        note: 'Buyers usually want turnkey interiors with a proper dining area and a compact study.',
      },
    ],
    briefs: [
      'Make a compact 2 BHK feel larger with full-height wardrobes, light finishes and a foldable dining table.',
      'Rebuild a small kitchen with a clean L-shape, a built-in chimney and shelves that reach the ceiling.',
      'Add under-bed storage and a work desk to a bedroom that must serve a young couple and their child.',
      'Fit a slim shoe and utility cabinet in the entry of a flat in a side-lane building where the landing is shared with neighbours.',
    ],
    access:
      'The crossing is very busy, with heavy foot and road traffic, so delivery timing needs care and vehicles often cannot stop for long. Many buildings are older and may have stairs only or a small lift. Noise limits and working hours are usually set by the building, so confirm these before dates are fixed.',
    style:
      'Smaller flats do best with bright, uncluttered design and furniture that earns its space. Pull-out baskets, fold-away tables and compact seating usually matter more here than decorative extras, and finishes should be easy to wipe clean in busy households.',
    landmarks: ['Gariahat Market', 'Dover Lane'],
    nearby: [
      'ballygunge',
      'southern-avenue',
      'dhakuria',
      'lake-gardens',
      'rashbehari',
    ],
    faqs: [
      {
        question: 'Can you work in a small flat above a busy Gariahat road?',
        answer:
          'Yes. Compact flats are a regular brief. We keep on-site work short by making units in our workshop and fitting them in sequence. Delivery is timed around local congestion, and we confirm with your building whether panels must be carried by stairs or lift.',
      },
      {
        question:
          'How do you reduce noise for neighbours in a crowded building?',
        answer:
          "We plan noisy tasks, such as drilling, within the working hours your society allows, and keep them as brief as possible. Most cutting is done off-site. Please share your society's rules at the start so the schedule respects them.",
      },
      {
        question: 'How much storage can I get in a very small bedroom?',
        answer:
          'More than most owners expect. Full-height wardrobes, a loft above the door, and a storage bed use dead space. We measure the room, show the layout in a 3D visualisation before work starts, and keep door swing and walking space clear so the room stays comfortable.',
      },
    ],
    geo: { lat: 22.518, lng: 88.365 },
  },
  {
    slug: 'dhakuria',
    name: 'Dhakuria',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Dhakuria is a residential neighbourhood in south Kolkata close to the Dhakuria Lakes and Rabindra Sarobar, with a railway station and bridge at its centre and a mix of old colonies and new apartments.',
    housingStock:
      'Much of the area grew from residential colonies set up in the decades after Independence, so there are many independent houses and low-rise flats of that period. Over time a number of these have been replaced by apartment buildings, especially on larger plots and along main roads. Residents often include families that have stayed for generations alongside newer buyers, so interior needs vary from simple refits to full turnkey fit-outs.',
    homes: [
      {
        type: 'Post-Independence colony house',
        size: '1,000–2,000 sq ft (2–3 BHK per floor)',
        note: 'Families ask for a fresh kitchen and bathrooms and better wardrobes, usually floor by floor.',
      },
      {
        type: 'Low-rise apartment',
        size: '800–1,300 sq ft (2–3 BHK)',
        note: 'Owners want to update storage and bathrooms without changing the walls.',
      },
      {
        type: 'Newer apartment block flat',
        size: '1,100–1,800 sq ft (3 BHK)',
        note: 'Buyers ask for complete turnkey interiors with a good kitchen and a small work area.',
      },
    ],
    briefs: [
      'Convert a rear ground-floor room of a colony house into a study and guest room with a built-in bed and shelves, reusing the existing window.',
      'Fit a raised-plinth wardrobe on the ground floor so the base stays off a floor that can get wet.',
      'Plan a modular kitchen for a family that cooks daily, with a tall provisions unit and good exhaust.',
      'Add a shoe cabinet and storage for umbrellas and raincoats near the entrance of a flat, since monsoon brings wet things indoors.',
    ],
    access:
      'Roads near the station and bridge can be crowded and some residential lanes are narrow, so check how close a vehicle can reach your gate. Independent houses may have staircases only, while newer buildings usually have lifts. Many areas are close to the lakes, so rain can make lanes slow during monsoon. Confirm society rules on permissions before work begins.',
    style:
      'A relaxed, practical approach works well: light woods, simple handles and storage built to last in a humid setting. Rooms in older colony houses often benefit from fresh paint and well-lit ceilings rather than heavy decoration.',
    landmarks: [
      'Dhakuria Lakes',
      'Rabindra Sarobar',
      'Dhakuria railway station',
    ],
    nearby: [
      'lake-gardens',
      'jadavpur',
      'southern-avenue',
      'gariahat',
      'baghajatin',
    ],
    faqs: [
      {
        question:
          'Does Dhakuria have drainage or waterlogging problems that affect interiors?',
        answer:
          'Some low-lying lanes may hold water in heavy rain, which can matter for ground-floor homes. We avoid placing plain boards directly on floors that can get wet, use water-resistant materials, and recommend raised plinths on ground floors. Ask your neighbours or society about past flooding before we plan.',
      },
      {
        question:
          'Can you fit a new kitchen in a colony house without major construction?',
        answer:
          'Often yes. We work within existing plumbing and window positions where possible, and add exhaust and tall storage along the existing walls. If pipes or wiring need repair, we tell you at the site measurement so the work is done before cabinets are built.',
      },
      {
        question:
          'How long will interiors take for a flat near the station area?',
        answer:
          'Our standard is delivery within 45 days of design sign-off. Access issues, society permissions or repairs can affect the on-site part, so we flag these early. We do not promise a date until we have measured your flat and confirmed access with your building.',
      },
    ],
    geo: { lat: 22.51, lng: 88.37 },
    pin: ['700031'],
  },
  {
    slug: 'lake-gardens',
    name: 'Lake Gardens',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Lake Gardens lies in south Kolkata close to Rabindra Sarobar and Dhakuria, with orderly roads, parks and a quiet, family-oriented feel that sets it apart from the nearby main roads.',
    housingStock:
      'Streets are regular and plots are often well-sized. Homes are mostly independent houses from the mid-twentieth century onward, along with some newer apartment buildings that have replaced older plots. Many houses have been extended or divided over time, which can leave unusual room shapes. Owners often renovate in stages as family needs change.',
    homes: [
      {
        type: 'Independent house, planned layout',
        size: '1,500–3,000 sq ft (3–4 BHK across floors)',
        note: 'Owners ask for refitted kitchens, bathrooms and bedrooms, often floor by floor.',
      },
      {
        type: 'Apartment on a rebuilt plot',
        size: '1,100–1,800 sq ft (3 BHK)',
        note: 'Buyers want turnkey interiors with a clean look and flexible storage.',
      },
      {
        type: 'Older low-rise flat',
        size: '800–1,200 sq ft (2 BHK)',
        note: 'Families ask for new wardrobes, a pooja corner and a more usable kitchen.',
      },
    ],
    briefs: [
      'Upgrade an extended house where an added room has an awkward shape, using custom storage to square off the corners.',
      "Plan a ground-floor parents' suite with grab-friendly fittings and low storage, kept clear of the garden-side door.",
      'Replace old built-in cupboards with modern wardrobes that match the ceiling height of older rooms.',
      'Fit a garden-facing sitting area with storage and a bench for a house that has a small front plot.',
    ],
    access:
      'Streets are generally regular and easier for vehicles than in older parts of the city, but they can be tight when residents park on both sides. Many houses have gates and compounds where a small vehicle can enter. Some new buildings have lifts and some do not, so we check at the site visit. Confirm any local association rules about work hours.',
    style:
      'Residents often favour a calm, family-friendly look with natural tones, good lighting and storage that blends in. Simple, warm woods and understated handles tend to suit the orderly, green streets of the area.',
    landmarks: ['Rabindra Sarobar', 'Dhakuria Lakes'],
    nearby: [
      'dhakuria',
      'southern-avenue',
      'gariahat',
      'golf-green',
      'jadavpur',
    ],
    faqs: [
      {
        question:
          'Can you work with an extended house that has odd room shapes?',
        answer:
          'Yes. Additions made over the years often leave angled walls or short corners. Panels are made to your measurements in Tangra, so those lines are handled in the cut. We measure carefully and show the layout in a 3D visualisation before anything is built.',
      },
      {
        question: 'Do I need permissions to renovate a house in Lake Gardens?',
        answer:
          'Cabinets and finishes are generally interior work, but structural changes or extensions may need approval, and some blocks have resident association rules. We do not handle municipal approvals, so check with your local authority or architect for anything beyond interiors.',
      },
      {
        question: 'Can I renovate one floor and leave the others as they are?',
        answer:
          'Yes, and many owners do. We plan each floor separately, keep dust and noise confined to the working floor as far as we can, and agree a clear access route. This approach also lets you spread the interior spend over time, with each stage fully itemised.',
      },
    ],
    geo: { lat: 22.508, lng: 88.363 },
    pin: ['700045'],
  },
  {
    slug: 'golf-green',
    name: 'Golf Green',
    city: 'kolkata',
    zone: 'South Kolkata',
    summary:
      'Golf Green is a residential colony in south Kolkata, roughly between Jadavpur and Tollygunge, set a short distance east of the Royal Calcutta Golf Club. Many of its homes are modest houses and low-rise flats.',
    housingStock:
      'Many homes are modest houses and low-rise flats from past decades, with floors added as households grew. Families have often stayed for years. Some newer apartment buildings have appeared where older houses were redeveloped. Many plots are compact, so rooms are efficient rather than large, and renovation focuses on getting more out of existing space.',
    homes: [
      {
        type: 'Compact independent house',
        size: '800–1,600 sq ft (2–3 BHK per floor)',
        note: 'Families ask for upgraded kitchens, bathrooms and storage while leaving the structure alone.',
      },
      {
        type: 'Low-rise apartment',
        size: '700–1,200 sq ft (2–3 BHK)',
        note: 'Owners want space-saving wardrobes and a simple modular kitchen within the existing plan.',
      },
      {
        type: 'Newer apartment on a redeveloped plot',
        size: '1,000–1,500 sq ft (2–3 BHK)',
        note: 'Buyers ask for turnkey interiors with a clean look and a compact study.',
      },
    ],
    briefs: [
      'Replace old cupboards in a compact bedroom with full-height wardrobes that use every inch of wall.',
      'Build a modular kitchen in a small flat with a tall unit for provisions and slim drawers under the counter.',
      'Create a combined dining and work area in the living room of a flat that has no spare room.',
      'Phase interiors across a family house, finishing one floor now and repeating the same materials later at a controlled cost.',
    ],
    access:
      'Lanes in a compact colony can be narrow, and cars parked outside homes may limit space for a delivery vehicle, so planning the stop point matters. Many houses have stairs only and newer buildings may have a small lift. Check any local society or association rules for work hours and ask us to confirm lift sizes at the visit.',
    style:
      'Floor-by-floor upgrades suit tough, easy-to-maintain finishes chosen once and repeated on later floors, so the house reads as one home. Plain shutters and modest handles keep costs steady, and a short list of materials makes later stages easier to match.',
    landmarks: ['Royal Calcutta Golf Club', 'Tollygunge Club'],
    nearby: ['jadavpur', 'tollygunge', 'lake-gardens', 'dhakuria'],
    faqs: [
      {
        question:
          'Can you design interiors for a compact house in Golf Green on a tight budget?',
        answer:
          'We can keep the design simple and durable, which helps control cost. The itemised estimate shows where money goes, so you can choose which rooms to do first. We do not state a per-area price, because it depends on the scope and materials of each home.',
      },
      {
        question: 'How do you handle narrow lanes when delivering panels?',
        answer:
          'We check the lane width and gate during the site measurement and plan the delivery vehicle size accordingly. If a larger vehicle cannot enter, panels are carried from the nearest stopping point. Telling us early about parked cars or lane limits helps keep delivery smooth.',
      },
      {
        question:
          'Can you add a floor-wise renovation plan for a growing family?',
        answer:
          'Yes. Many families here add floors over time. We can design the current floor now and keep the style and materials consistent for later floors. Each stage gets its own itemised estimate, so you pay only for the stage you are doing.',
      },
    ],
    geo: { lat: 22.494, lng: 88.366 },
    pin: ['700095'],
  },
];
