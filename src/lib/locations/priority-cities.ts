import type { FAQ } from '@/lib/seo/schema';
import { SITE } from '@/lib/seo/site';
import { FINISHES, SCOPES } from '@/lib/estimate';
import { formatINR } from './content';
import type { CityData } from './types';
import {
  KOLKATA_CHECKLIST,
  KOLKATA_EXTRA_FAQS,
  KOLKATA_INTRO,
  KOLKATA_META_TITLE,
} from './kolkata';

/**
 * The two cities the studio most wants to be found in, in order. Their pages
 * carry hand-written copy, a budget table and a hiring checklist; every other
 * city is assembled from the dataset. They also lead the footer and llms.txt.
 */
export const PRIORITY_CITY_SLUGS = ['kolkata', 'siliguri'] as const;

export interface PriorityCityCopy {
  metaTitle: string;
  intro: string[];
  checklist: { title: string; text: string }[];
  extraFaqs: FAQ[];
}

// Siliguri is quoted on the Kolkata baseline; transport from the Tangra
// workshop and installation travel are separate lines in the estimate.
const siliguri = (n: number) => formatINR(n);

const SILIGURI: PriorityCityCopy = {
  metaTitle: 'Interior Designers in Siliguri: Cost, Free 3D | Silver Storey',
  intro: [
    `Silver Storey designs and builds home and office interiors in Siliguri: complete flats and houses, modular kitchens, wardrobes and commercial spaces. You get free 3D visualisation, an itemised quote and a ${SITE.warranty.termYears}-year warranty on modular components and workmanship.`,
    'The city has two very different kinds of home. Apartments and townships are growing along Sevoke Road, Matigara and Uttorayon, while Hakim Para, Pradhan Nagar and Champasari have many independent family houses. A new flat usually needs storage and lighting planned into a standard layout. A family house often needs the kitchen, stairs and several bedrooms planned floor by floor.',
    'Rain decides the materials. Siliguri sits at the foot of the hills and has a long, heavy monsoon, so kitchens and bathrooms get boiling-water-proof (BWP) plywood with sealed edges, wardrobes on outer walls get an air gap behind them, and seepage is repaired before any joinery goes up.',
    'We are open about where we work from. Our head office and workshop are in Tangra, Kolkata, and we do not have a Siliguri showroom. Your home is measured on site, designs are approved in 3D, the furniture is made in our own workshop and sent by road, and you get regular photo and video updates while it is installed. We confirm the schedule for your address before you commit.',
  ],
  checklist: [
    {
      title: 'Is the quote itemised?',
      text: 'Every unit should be listed with its size, board grade, shutter finish and hardware brand, so that two quotes can be compared.',
    },
    {
      title: 'Will the boards survive the monsoon?',
      text: 'Ask for BWP plywood in writing for the kitchen, bathrooms and any wall that has been damp.',
    },
    {
      title: 'Where is the furniture made?',
      text: 'It can be a local workshop or one in another city. Ask to see it, and ask who fits it in your home. Ours is in Kolkata.',
    },
    {
      title: 'Who comes back if something fails?',
      text: 'Ask how a warranty visit is arranged in Siliguri and what the warranty leaves out.',
    },
    { title: 'When do you pay?', text: SITE.commitment },
    {
      title: 'Do you see the design first?',
      text: 'You should approve a 3D view of each room before anything is manufactured.',
    },
  ],
  extraFaqs: [
    {
      question: 'How do I choose the best interior designer in Siliguri?',
      answer:
        'Compare two or three firms on the same points: an itemised quote, BWP plywood for wet areas, 3D designs before you commit, proof of where the furniture is made, and a written warranty with a clear way to call someone back. Local firms and firms from Kolkata can both do good work, so judge the written quote.',
    },
    {
      question: 'Does Silver Storey have an office in Siliguri?',
      answer:
        'No. Our head office and workshop are in Tangra, Kolkata. We take up projects in Siliguri with on-site measurement, 3D approval, furniture made in our own workshop and supervised installation at your home.',
    },
    {
      question: 'What does a full 2BHK or 3BHK interior cost in Siliguri?',
      answer: `Indicative ranges on our Kolkata baseline, before transport and installation travel, are ${siliguri(550000)} to ${siliguri(1200000)} for a 2BHK and ${siliguri(800000)} to ${siliguri(1800000)} for a 3BHK. Painting, electrical rework, civil changes and loose furniture are extra.`,
    },
  ],
};

const COPY: Record<string, PriorityCityCopy> = {
  kolkata: {
    metaTitle: KOLKATA_META_TITLE,
    intro: KOLKATA_INTRO,
    checklist: KOLKATA_CHECKLIST,
    extraFaqs: KOLKATA_EXTRA_FAQS,
  },
  siliguri: SILIGURI,
};

export function priorityCopy(slug: string): PriorityCityCopy | undefined {
  return COPY[slug];
}

/** Home sizes by finish grade, scaled to the city like the calculator does. */
export function budgetRows(
  city: CityData,
): { label: string; cells: string[] }[] {
  return SCOPES.filter((s) => s.group === 'home').map((s) => {
    // Every city is quoted on the Kolkata baseline (see content.ts).
    void city;
    const from = s.from;
    const to = s.to;
    return {
      label: s.label,
      cells: FINISHES.map((f) => {
        const at = (share: number) => formatINR(from + share * (to - from));
        return `${at(f.low)} – ${at(f.high)}`;
      }),
    };
  });
}
