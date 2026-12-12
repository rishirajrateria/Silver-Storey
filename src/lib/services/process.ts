import { PROCESS_STEPS } from '@/lib/seo/process';
import { SITE } from '@/lib/seo/site';
import type { ServiceData } from './index';

type Step = { name: string; text: string };

const WARRANTY = `${SITE.warranty.termYears}-year warranty on modular components and workmanship`;
const DAYS = SITE.stats.deliveryDays;

/**
 * The last step of the process, in each service's own terms. The generic
 * step ("home handed over within 45 days") is right for home packages and
 * wrong for an office, a shop or a ceiling, so those say what their own page
 * says, or that the timeline is confirmed at the estimate.
 */
const FINAL_STEP: Record<string, Step> = {
  'commercial-office-interiors': {
    name: 'Handover in 6–10 weeks',
    text: `Offices of 2,000–5,000 sq ft are usually completed within 6–10 weeks of design approval, scheduled around your lease and IT commissioning dates. Modular items are made in our Tangra workshop, with a ${WARRANTY}.`,
  },
  'retail-store-interiors': {
    name: 'Handover date agreed in writing',
    text: `The fit-out timeline depends on the size of the shop and the services work, and is confirmed at the estimate. Modular items are made in our Tangra workshop, with a ${WARRANTY}.`,
  },
  'restaurant-cafe-interiors': {
    name: 'Handover date agreed in writing',
    text: `The fit-out timeline depends on the size of the space, the kitchen and exhaust work and licences, and is confirmed at the estimate. Modular items are made in our Tangra workshop, with a ${WARRANTY}.`,
  },
  'false-ceiling-design': {
    name: 'Timeline confirmed at the estimate',
    text: 'The ceiling schedule depends on the area and the lighting and AC work above it, and is confirmed at the estimate. Standard gypsum ceilings carry a 6-month warranty, as set out on our warranty page.',
  },
  'renovation-remodeling': {
    name: 'Phased handover',
    text: 'A full renovation usually means moving out for 4–8 weeks; partial renovations are phased room by room. The timeline is confirmed at the estimate, after the condition survey.',
  },
  'bathroom-interiors': {
    name: 'Handover in 12–18 working days',
    text: `A complete strip-out and refit typically takes 12–18 working days, including waterproofing cure time. Modular vanity and storage carry the ${WARRANTY}.`,
  },
  '4bhk-interior-design': {
    name: 'Execution in 45–75 days',
    text: `Execution usually takes 45–75 days from design approval, depending on civil work and custom furniture, with a ${WARRANTY}.`,
  },
  'villa-interior-design': {
    name: 'Timeline confirmed at the estimate',
    text: `Villa timelines depend on the scope, civil work and custom furniture, and are confirmed in writing at the estimate. Modular items carry the ${WARRANTY}.`,
  },
  'luxury-interior-design': {
    name: 'Timeline confirmed at the estimate',
    text: `Timelines for high-end work depend on sourcing and custom pieces, and are confirmed in writing at the estimate. Modular items carry the ${WARRANTY}.`,
  },
};

const HOME_FINAL: Step = {
  name: `Delivery in ${DAYS} days`,
  text: `Modular units are manufactured in our workshop while site work proceeds; your home is handed over within ${DAYS} days of design sign-off, with a ${WARRANTY}.`,
};

/** The six process steps with the last one worded for this service. */
export function serviceProcessSteps(service: ServiceData): Step[] {
  const last =
    FINAL_STEP[service.slug] ??
    // Wardrobes and pooja units are modular and follow the home timeline in
    // their own FAQs; their page copy is not overridden.
    HOME_FINAL;
  return [...PROCESS_STEPS.slice(0, -1), last];
}
