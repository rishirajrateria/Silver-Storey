import type { FAQ } from '@/lib/seo/schema';

/**
 * Additional FAQs for the first eleven services in SERVICES. Keyed by service
 * slug and merged with each service's own faqs. Every rupee figure is taken
 * from the service data in ./index.ts.
 */
export const EXTRA_FAQS_A: Record<string, FAQ[]> = {
  'full-home-interiors': [
    {
      question:
        'What mistakes should I avoid when planning full home interiors?',
      answer:
        'The common ones are finalising designs before the site is measured, forgetting to plan electrical and plumbing points, judging finishes from a tiny sample, and signing without reading the itemised quote. Check the 3D visualisation room by room, ask what is excluded, and approve the design in writing before work starts.',
    },
  ],

  'modular-kitchen': [
    {
      question: 'How should I plan storage and layout in a modular kitchen?',
      answer:
        'Keep the sink, hob and fridge in an easy triangle so you are not crossing the kitchen while cooking. Put heavy pots in deep drawers at waist height, and keep spices and oils in a pull-out near the hob. Tall units suit grains and appliances, while wall units hold lighter items. We plan from how you cook.',
    },
    {
      question: 'How do I look after a modular kitchen?',
      answer:
        'Wipe spills quickly, especially around the sink and hob, and do not let water stand at cabinet bases. Clean laminate and acrylic with a soft damp cloth and mild soap, and skip abrasive scrubbers on glossy shutters. Keep the chimney filter clean so grease does not settle on shutters and handles.',
    },
  ],

  'living-room-interiors': [
    {
      question: 'Can a TV unit hide the wires and fit a wall-mounted TV?',
      answer:
        'Yes. We plan conduits, power points and data points behind the unit before any panelling goes up, so cables stay out of sight. The unit is sized to your actual TV, with room for a set-top box, sound bar and ventilation. Tell us your TV size and any equipment you already own.',
    },
    {
      question: 'Should I choose wall panelling, wallpaper or textured paint?',
      answer:
        'Panelling is hard-wearing and adds depth, wallpaper is quicker to put up, and textured paint is simple to refresh later. Whichever you pick, any dampness on the wall should be fixed first, because seepage can spoil wallpaper and wood panels. We check the wall before recommending a finish.',
    },
    {
      question: 'Can you design around the sofa I already own?',
      answer:
        'Yes. Send us its measurements and photos, and we plan the seating layout, rug and colour palette around it. If the sofa is a poor fit for the room, we will say so, but you decide whether to keep it, and the TV wall and ceiling can be designed to match its style.',
    },
    {
      question: 'How should a living room be lit?',
      answer:
        'Use three layers: ambient light from cove or ceiling lights, task light such as a reading lamp beside the sofa, and accent light on the feature wall or display unit. Put each layer on its own switch or dimmer so the room can shift from bright for guests to soft for evenings.',
    },
  ],

  'bedroom-interiors': [
    {
      question: 'Which headboard wall finish works for a bedroom?',
      answer:
        'An upholstered panel feels soft and quiet, wood or veneer panelling is durable and easy to dust, and paint or wallpaper is the lightest on budget. Pick based on how you use the room. If you like reading in bed, a padded headboard is more comfortable against your back.',
    },
    {
      question: 'Hydraulic or box storage bed, which should I choose?',
      answer:
        'A hydraulic bed lifts the whole mattress platform with little effort and suits bulky items like blankets and luggage. A drawer-style bed is easier for everyday items but needs floor space to pull the drawers out. Choose by what you will store and how much clearance the room leaves around the bed.',
    },
    {
      question: 'Where should the AC go in a bedroom design?',
      answer:
        'Place it so cold air does not blow straight onto the bed, and so the wardrobe doors do not block it. We fix the AC position first, then plan the false ceiling, curtain pelmet and wardrobe around it, so the unit, the pipe route and the service access are all accounted for.',
    },
    {
      question: 'How should I plan bedroom lighting?',
      answer:
        'Use warm, dimmable light rather than one bright central fitting. Combine soft cove or ceiling light, bedside lamps or wall lights, and a light inside the wardrobe. We place switches at the door and on both sides of the bed, so you can switch everything off without getting up.',
    },
  ],

  'bathroom-interiors': [
    {
      question: 'How is waterproofing handled in a bathroom renovation?',
      answer:
        'Waterproofing goes on the floor and lower walls before any tiling, and it is part of the package. Ask for the floor to hold water for a while and be checked for leaks before tiles go down. Skipping this step is a common cause of damp patches on the ceiling of the flat below.',
    },
    {
      question: 'Is a wall-hung WC better than a floor-mounted one?',
      answer:
        'A wall-hung WC leaves the floor clear, which makes cleaning easier and the room look larger. It needs a concealed cistern and a wall or frame that can carry the load. In an apartment, the position of the existing soil pipe often decides where the WC can sit, so we check it on site.',
    },
    {
      question: 'Can I change the bathroom layout in an apartment?',
      answer:
        'Small changes, like moving the vanity or shower, are usually simple. Moving the WC far from the existing drain pipe is harder, because the pipes are fixed by the building and the floor slab should not be cut. Check your society’s rules, and we will confirm what is possible after the site visit.',
    },
    {
      question: 'Which tiles are safe for a bathroom floor?',
      answer:
        'Use matte or anti-slip tiles on the floor, because glossy tiles become slippery when wet. Large-format tiles on the walls mean fewer grout lines, so there is less to scrub. We match the floor slope to the drain so water leaves the room instead of pooling by the shower partition.',
    },
  ],

  'dining-room-interiors': [
    {
      question: 'Should I choose a round or rectangular dining table?',
      answer:
        'A round table suits a square or compact space and makes conversation easier, while a rectangular one fits long, narrow rooms and seats extra guests at the ends. Our table-size answer on this page covers clearance for either shape. We test both shapes on your plan before you decide.',
    },
    {
      question: 'How big should a crockery unit be?',
      answer:
        'Size it to what you own and what you plan to buy, not to the wall. A common mix is closed storage at the bottom for heavy items, glass-fronted shelves above for display pieces, and drawers for cutlery and table linen. We ask for a rough list of your crockery during the consultation.',
    },
    {
      question: 'Can a bar or breakfast counter work in a small flat?',
      answer:
        'Yes, when the counter replaces something rather than adding to it. In open-plan homes it can act as a partition between kitchen and dining, with stools tucked under. It needs knee space and walking room around it, so we check on the plan before suggesting one. Otherwise a standard table is more practical.',
    },
    {
      question: 'Which dining table material is easiest to live with?',
      answer:
        'Veneer and laminate tops resist daily wear and wipe clean easily. Solid wood is warm and repairable but needs coasters and mats. Marble looks striking, but it can stain or etch from oil, turmeric and acidic liquids, so it suits households that wipe spills immediately. We show samples before you choose.',
    },
    {
      question: 'How should pendant lights be placed over a dining table?',
      answer:
        'Centre them over the table, not the room. Hang them low enough to light the table surface and high enough that nobody’s view across the table is blocked. A dimmer helps, since the same light must work for a quick breakfast and a long dinner. We confirm the drop height on site.',
    },
  ],

  'home-office-interiors': [
    {
      question:
        'What desk height and layout is comfortable for long work hours?',
      answer:
        'A desk height of roughly 29 to 30 inches suits most adults, with an adjustable chair so your elbows rest at about a right angle. Put the top of the monitor near eye level and keep the keyboard close. We size the desk to your equipment, such as a laptop with a second monitor.',
    },
    {
      question: 'How do I light a home office for video calls?',
      answer:
        'Face the main light source, such as a window or a lamp placed in front of you, and avoid a bright window behind you. Add a neutral 4000K task light for the desk, and keep the backdrop uncluttered. We plan the desk position so the camera, light and backdrop work together.',
    },
    {
      question: 'Will acoustic panels make my home office soundproof?',
      answer:
        'Not completely. Acoustic panels reduce echo and make your voice clearer on calls, but they do not block noise coming through walls or doors. A solid door with door seals helps more against outside sound. We explain what improvement to expect before you decide how much to spend.',
    },
    {
      question: 'How do you manage cables and power points in a home office?',
      answer:
        'We mark the socket and data positions before the desk is built, so cables run inside the furniture, not across the floor. Cut-outs on the desk, a tray under the top and a spot for the router and charger keep things tidy. Tell us how many devices you use daily.',
    },
    {
      question: 'Can the home office also work as a guest room?',
      answer:
        'Yes. Options include a sofa-cum-bed, a fold-down wall bed, or a desk that folds away when not in use. The trade-off is floor space, so we plan the bed’s opening clearance and storage for bedding. This suits flats where a separate guest room is not possible.',
    },
  ],

  'wardrobe-design': [
    {
      question: 'How should I plan the inside of a wardrobe?',
      answer:
        'Start with a list of what you own: long hanging for sarees and coats, shorter hanging for shirts and kurtas, drawers for folded clothes, shelves for bags and room for luggage. We design the layout from that list, which works better than a standard set of shelves. Daily-use items go between waist and shoulder height.',
    },
    {
      question: 'Should a wardrobe go all the way to the ceiling?',
      answer:
        'Usually yes. A full-height wardrobe with a loft uses space that would otherwise collect dust and gives you room for items used rarely, like suitcases and festive bedding. The loft needs a step stool, so we keep only light, occasional items up there and put everyday clothes lower down.',
    },
    {
      question: 'How do wardrobes cope with humid weather?',
      answer:
        'Moisture-resistant boards, such as the BWP and MR plywood we use, hold up better than plain particle board in humid weather. You can help by letting damp clothes dry fully before storing them, leaving gaps for air, and keeping the wardrobe away from seeping walls. We flag any damp wall during the site visit.',
    },
    {
      question: 'Can a wardrobe fit around beams and uneven walls?',
      answer:
        'Yes. We measure the actual space on site, since walls and ceilings in many buildings are not perfectly straight. Filler panels and small adjustments close the gaps, and the wardrobe can be shaped around a beam or an AC. This is why units are made after measurement, not from stock sizes.',
    },
    {
      question: 'What does the warranty cover on a wardrobe?',
      answer:
        'The 10-year warranty covers modular components, hardware and the workmanship of installation. Register within 7 days and claim within 30 days. It excludes normal wear and tear, misuse, moisture, harsh cleaners, labour and transport charges on a claim, and third-party products, which carry their own manufacturer warranty. See the Warranty page for full terms.',
    },
  ],

  'false-ceiling-design': [
    {
      question: 'How much ceiling height will a false ceiling take away?',
      answer:
        'A full drop ceiling lowers the whole room, while a peripheral design only drops the edges and keeps the centre at full height. The drop needed depends on what is hidden above, such as wiring, cove lights or AC ducting. In low rooms we keep the drop small and use profile lights instead.',
    },
    {
      question: 'Is a false ceiling safe if my building has seepage?',
      answer:
        'Fix the leak first. Gypsum board and POP both suffer when moisture keeps reaching them, and a concealed leak is hard to find later. Moisture-resistant boards exist for damp areas, but they do not replace repairing the source. We check the slab and walls for damp marks before closing the ceiling.',
    },
    {
      question: 'Where do fans and ACs fit with a false ceiling?',
      answer:
        'Ceiling fans must be fixed to the slab itself, not to the false ceiling, so the hook or rod is placed before the board goes up. Cassette or ducted ACs need an opening or access panel for servicing. We settle fan and AC positions before the frame is built.',
    },
    {
      question: 'Do false ceilings crack, and how do I maintain them?',
      answer:
        'Fine cracks can appear along board joints over time, especially with building movement or damp. Proper jointing tape and compound reduce this, and a hairline crack can be filled and repainted. Avoid hanging heavy items from the ceiling, and keep an eye out for stains, which mean a leak above.',
    },
    {
      question:
        'What is the difference between cove lighting and profile lights?',
      answer:
        'Cove lighting hides an LED strip in a recess so the light bounces off the ceiling and gives a soft glow. Profile lights are slim linear fittings that give a clean, visible line of light, often used as an accent or task light. Many ceilings combine both, with the drivers placed where they can be reached.',
    },
  ],

  '1bhk-interior-design': [
    {
      question: 'Where can I find extra storage in a 1BHK?',
      answer:
        'Look up and down. Space above the wardrobe and doors, under the bed, inside a sofa-cum-bed, along the kitchen’s tall units and in a foyer cabinet all add storage without taking floor space. We plan these during the layout stage, so the storage sits in unused corners and not in the walking area.',
    },
    {
      question: 'How can I fit a dining area into a 1BHK?',
      answer:
        'Use a breakfast counter attached to the kitchen, a drop-leaf or fold-down table, or a compact table with stools that tuck under. The choice depends on where the kitchen opens into the living area. We check walking clearance on the plan, so the table does not block the route to the balcony or bedroom.',
    },
    {
      question: 'Can the walls of a 1BHK be removed to open up the space?',
      answer:
        'Only if they are not load-bearing, and your society or building usually has to approve structural changes. Many flats rely on certain walls to carry load, so we do not suggest demolition without checking. Often a sliding partition or a half-height counter gives an open feel with no structural risk.',
    },
    {
      question: 'Which kitchen layout suits a 1BHK?',
      answer:
        'A single-wall or L-shaped kitchen usually fits a 1BHK best, because both leave floor space for walking. A parallel layout works when the room is wide enough for two runs with a clear aisle between them. We measure the kitchen first, then place the sink, hob and fridge so the work flows without bumping into each other.',
    },
    {
      question: 'How is work split between your workshop and the site?',
      answer:
        'Our Tangra workshop manufactures the modular units, such as the kitchen, wardrobe and bed, while civil, electrical and ceiling work go on at the flat. Running both together is how we aim to finish within 45 days of design sign-off. Units arrive finished and are fitted on site.',
    },
  ],

  '2bhk-interior-design': [
    {
      question: 'What should I finalise before design sign-off on a 2BHK?',
      answer:
        'Go through the 3D visualisation room by room and confirm layouts, wardrobe and kitchen positions, finishes, and electrical and light points. Units are made in our Tangra workshop from the approved design, so late changes can affect the 45-day delivery. Check the itemised estimate against the design so both match before you approve.',
    },
    {
      question: 'What is usually not part of a 2BHK interior quote?',
      answer:
        'The itemised estimate lists every inclusion. Anything not listed is outside the quote unless added in writing, so check it line by line and ask us about anything unclear before you sign. That way the final cost holds.',
    },
    {
      question: 'How should I split my budget between rooms?',
      answer:
        'Spend first on what is hard to change later: the kitchen, wardrobes, electrical points and ceilings. Loose furniture, curtains and décor can follow in stages. Since the quote is itemised, you can approve the core work now and add or upgrade other rooms later.',
    },
    {
      question: 'What should I check with my housing society before starting?',
      answer:
        'Ask about permitted working hours, rules for moving materials and using the lift, any deposit or permission letter, and where debris can be placed. Rules differ between buildings. Sorting this out before work begins prevents stoppages. Tell us the society’s rules at the start so we can plan the schedule around them.',
    },
    {
      question: 'Can a pooja unit or study nook be added to a 2BHK?',
      answer:
        'Yes. A wall-mounted mandir unit starts at ₹45,000 under our pooja room service, and a study nook can be built into a bedroom or the living area. Both are added to the same itemised estimate, so they are designed with the rest of the flat instead of fitted in afterwards.',
    },
  ],
};
