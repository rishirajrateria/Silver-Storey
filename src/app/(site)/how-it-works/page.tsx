import type { Metadata } from 'next';
import HowItWorksPage from '@/features/HowItWorks/HowItWorksPage';
import { HOW_IT_WORKS_FAQS } from '@/features/HowItWorks/faqs';
import { getProjectPageLinks } from '@/lib/db/content';
import JsonLd from '@/lib/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import {
  breadcrumbSchema,
  faqSchema,
  graph,
  howToSchema,
  webPageSchema,
} from '@/lib/seo/schema';
import { PROCESS_STEPS } from '@/lib/seo/process';
import { SITE } from '@/lib/seo/site';

const PATH = '/how-it-works';
const TITLE = 'How Our Kolkata Interior Design Process Works | Silver Storey';
const DESCRIPTION = `How a Silver Storey interior project in Kolkata runs in six steps, and when you pay. Free consultation and 3D, itemised quote, ${SITE.stats.deliveryDays}-day delivery after design sign-off.`;

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'How it Works', path: PATH },
];

export default async function Page() {
  const projectPages = await getProjectPageLinks();
  const jsonLd = graph(
    webPageSchema({
      name: TITLE,
      description: DESCRIPTION,
      path: PATH,
    }),
    breadcrumbSchema(CRUMBS),
    howToSchema({
      name: 'How a Silver Storey interior design project works',
      description: DESCRIPTION,
      steps: PROCESS_STEPS,
    }),
    faqSchema(HOW_IT_WORKS_FAQS),
  );
  return (
    <>
      <JsonLd data={jsonLd} />
      <HowItWorksPage projectPages={projectPages} crumbs={CRUMBS} />
    </>
  );
}
