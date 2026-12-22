import type { FAQ } from '@/lib/seo/schema';
import { SITE } from '@/lib/seo/site';
import { FINISHES, SCOPES } from '@/lib/estimate';
import { formatINR } from './content';

/**
 * Hand-written copy for the Kolkata page. Every other city page is assembled
 * from the dataset; Kolkata is the head office and the market that matters
 * most, so its page says things only a Kolkata studio can say. Figures come
 * from the estimator, so they cannot drift from the calculator.
 */

/** 60 characters: the city phrase leads, then what searchers compare on. */
export const KOLKATA_META_TITLE =
  'Interior Designers in Kolkata: Cost, Free 3D | Silver Storey';

export const KOLKATA_INTRO: string[] = [
  `Silver Storey is an interior design studio based in Kolkata, with its head office and manufacturing workshop in ${SITE.address.locality}. We design, build and install complete homes, modular kitchens and offices across the city, with free 3D visualisation, an itemised quote and delivery within ${SITE.stats.deliveryDays} days of design approval.`,
  'Kolkata homes fall into a few very different groups. New Town, Rajarhat and EM Bypass are mostly towers with standard 2BHK and 3BHK plans. Ballygunge, Alipore and Bhowanipore mix old houses with boutique redevelopments. Salt Lake has plotted houses and cooperative flats, while Behala, Garia and Tollygunge have many compact flats where storage decides the layout. We plan each type differently instead of reusing one package.',
  'The weather shapes the specification. Humidity and a long monsoon swell cheap boards and rust ordinary hinges, so our Kolkata kitchens and wardrobes start from boiling-water-proof (BWP) plywood or HDHMR with sealed edges and stainless-steel hardware. In older flats we check for seepage before any joinery goes up.',
  `Because the workshop is in the city, cabinets do not travel from another state, site visits are easy to arrange and you can see finishes, hardware and sample units in person. Founders ${SITE.founders[0].name} and ${SITE.founders[1].name} personally review every Kolkata project.`,
];

/** Home sizes by finish grade: the question behind most Kolkata searches. */
export function kolkataBudgetRows(): {
  label: string;
  cells: string[];
}[] {
  return SCOPES.filter((s) => s.group === 'home').map((s) => ({
    label: s.label,
    cells: FINISHES.map((f) => {
      const at = (share: number) => formatINR(s.from + share * (s.to - s.from));
      return `${at(f.low)} – ${at(f.high)}`;
    }),
  }));
}

/** What to compare when shortlisting; each point is checkable by the reader. */
export const KOLKATA_CHECKLIST: { title: string; text: string }[] = [
  {
    title: 'Is the quote itemised?',
    text: 'It should name the board grade, shutter finish and hardware brand for every unit. A lump sum cannot be compared with another quote.',
  },
  {
    title: 'Who makes the furniture?',
    text: 'Ask to visit the workshop. Ours is in Tangra and open to clients by appointment.',
  },
  {
    title: 'Which plywood goes near water?',
    text: 'In Kolkata the answer for kitchens and bathrooms should be BWP grade, in writing.',
  },
  {
    title: 'When do you pay?',
    text: `${SITE.commitment}`,
  },
  {
    title: 'What does the warranty exclude?',
    text: `Ours runs ${SITE.warranty.termYears} years on modular components and installation workmanship, and the exclusions are published on the warranty page.`,
  },
  {
    title: 'Do you see the design first?',
    text: 'You should approve a 3D view of each room before anything is manufactured.',
  },
];

/** Questions people ask about hiring in Kolkata that the shared FAQs do not cover. */
export const KOLKATA_EXTRA_FAQS: FAQ[] = [
  {
    question: 'How do I choose the best interior designer in Kolkata?',
    answer:
      'Shortlist two or three studios and compare the same things: an itemised quote naming board grade and hardware, 3D designs before you commit, a workshop you can visit, a written warranty and payments tied to stages. Silver Storey offers all five from its Tangra workshop, and you can check each one before you pay anything.',
  },
  {
    question:
      'What is the difference between an interior designer and an interior decorator in Kolkata?',
    answer:
      'A decorator works mainly with finishes, furniture, curtains and colour. An interior designer also plans the layout, storage, lighting, electrical points and joinery. Many Kolkata firms use both names. Silver Storey is a turnkey interior design studio: we design, manufacture and install, and styling is part of the same project.',
  },
  {
    question: 'Can I get interiors done in Kolkata on a small budget?',
    answer: `Yes. Our indicative starting figures in Kolkata are ${formatINR(350000)} for a 1BHK and ${formatINR(550000)} for a 2BHK in essential finishes. If the budget is tighter, do the kitchen and main wardrobes first and add the living room later; keep BWP plywood and save on shutter finish.`,
  },
];
