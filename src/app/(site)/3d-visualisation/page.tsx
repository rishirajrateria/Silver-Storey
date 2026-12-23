import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/seo/PageShell';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import CTASection from '@/components/seo/CTASection';
import FAQSection from '@/components/seo/FAQSection';
import { PageHero, Prose, FeatureList } from '@/components/seo/Prose';
import JsonLd from '@/lib/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import {
  breadcrumbSchema,
  faqSchema,
  graph,
  howToSchema,
  imageGallerySchema,
  webPageSchema,
  type FAQ,
} from '@/lib/seo/schema';
import { SITE } from '@/lib/seo/site';
import {
  getProjectPage,
  getProjectPageLinks,
  VISUALISATION_SLUG,
} from '@/lib/db/content';

export const revalidate = 300;

const PATH = '/3d-visualisation';
const TITLE = 'Free 3D Interior Design in Kolkata | Silver Storey';
const DESCRIPTION =
  'Free 3D interior visualisation from Silver Storey in Kolkata: see every room in its real materials and approve the design before manufacturing starts.';

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    '3D interior visualisation',
    '3D interior design rendering',
    'free 3D home design',
    '3D kitchen design',
    'interior design render Kolkata',
  ],
});

const STEPS = [
  {
    name: 'Site measurement',
    text: 'We measure every wall, window, beam and outlet at your site so the model is built on the real dimensions of your home.',
  },
  {
    name: 'Layout in 3D',
    text: 'Your designer builds the space in 3D and tests layouts — kitchen work triangle, wardrobe depths, TV sightlines — with you.',
  },
  {
    name: 'Materials and lighting',
    text: 'Laminates, acrylic, veneer, stone, tiles and the lighting scheme, chosen from the products we specify and shown in the model.',
  },
  {
    name: 'Photorealistic renders',
    text: 'Every room is rendered from several angles so you can see what the finished room is meant to look like.',
  },
  {
    name: 'Revise until it is right',
    text: 'Change a shutter colour, swap a countertop or move a unit. Design changes are made on screen before manufacturing starts.',
  },
  {
    name: 'Approve and build',
    text: 'The approved design becomes the production drawing, and the workshop builds from it.',
  },
];

const FAQS: FAQ[] = [
  {
    question: 'Is 3D visualisation really free?',
    answer: `${SITE.commitment} There is no separate design fee; you pay for execution, priced line by line in the itemised quote.`,
  },
  {
    question: 'Will the finished home look like the render?',
    answer:
      'The render is made from the materials and unit sizes in your quote, and the approved design is what our workshop manufactures from. Natural light, camera and finish samples always differ a little from a screen, so we recommend checking material samples before you approve.',
  },
  {
    question: 'Can I ask for changes to the 3D design?',
    answer:
      'Yes. Tell your designer what to change, such as a shutter colour, a countertop or the position of a unit, and the design is revised before you sign it off. Manufacturing starts only after you approve the design.',
  },
  {
    question: 'Do I get 3D visualisation for a single room?',
    answer:
      'Ask when you book the consultation. We take up single rooms as well as full homes, and we confirm what is included for your scope in the itemised estimate.',
  },
];

export default async function VisualisationPage() {
  const [page, projectPages] = await Promise.all([
    getProjectPage(VISUALISATION_SLUG),
    getProjectPageLinks(),
  ]);
  const images = (page?.sections ?? []).flatMap((s) => s.images);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: '3D visualisation', path: PATH },
  ];
  const jsonLd = graph(
    webPageSchema({
      name: TITLE,
      description: DESCRIPTION,
      path: PATH,
      primaryImage: page?.heroImageUrl ?? images[0]?.imageUrl,
    }),
    breadcrumbSchema(crumbs),
    howToSchema({
      name: 'How Silver Storey 3D visualisation works',
      description: 'From site measurement to a 3D design you approve.',
      steps: STEPS,
    }),
    imageGallerySchema({
      name: '3D visualisations by Silver Storey',
      path: PATH,
      images: images.map((i) => ({ url: i.imageUrl, caption: i.title })),
    }),
    faqSchema(FAQS),
  );

  return (
    <PageShell projectPages={projectPages}>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow="Complimentary 3D visualisation"
        title="See Your Home in 3D Before It Is Built"
        subtitle="3D renders of every room, in the materials we will use, so you approve a design you have already seen instead of a drawing you have to imagine."
      >
        <Breadcrumbs items={crumbs} />
      </PageHero>

      {images.length > 0 ? (
        <section
          className="mx-auto max-w-6xl px-6 py-8"
          aria-label="3D visualisation gallery"
        >
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((img) => (
              <li
                key={img.id}
                className="glass-panel overflow-hidden rounded-2xl"
              >
                <img
                  src={img.imageUrl}
                  alt={img.title}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-4">
                  <p className="font-semibold text-black">{img.title}</p>
                  {img.description && (
                    <p className="mt-1 text-sm text-black/55">
                      {img.description}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section className="mx-auto max-w-6xl px-6 py-8">
          <div className="glass-panel rounded-2xl p-8 text-center">
            <p className="mb-2 font-semibold text-black">
              No sample renders are published here yet
            </p>
            <p className="mx-auto max-w-md text-sm text-black/60">
              Your designer shows you the 3D design of your own rooms during the
              consultation process. To see what a project costs first, use the{' '}
              <Link href="/estimate" className="underline">
                free estimate calculator
              </Link>
              .
            </p>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-4xl px-6 py-10">
        <Prose>
          <h2>Why we visualise everything</h2>
          <p>
            Many disagreements on interior projects come from a gap between what
            was imagined and what was built. A 3D model narrows that gap: you
            see the shutter colour against your floor tile, how the false
            ceiling lighting falls on the dining table, whether the wardrobe
            leaves room to open the balcony door. Decisions become easy,
            revisions happen on screen instead of on site, and the production
            drawings come straight from the approved model — which is how we
            keep delivery to {SITE.stats.deliveryDays} days from design
            sign-off.
          </p>
          <h2>How it works</h2>
          <ol>
            {STEPS.map((s) => (
              <li key={s.name}>
                <strong>{s.name}.</strong> {s.text}
              </li>
            ))}
          </ol>
        </Prose>
        <div className="mt-8">
          <FeatureList
            title="What you receive"
            items={[
              'Renders of every room',
              'Material and colour choices shown in the design',
              'Layout drawings',
              'Design changes before you sign off',
              'An approved design that becomes the production drawing',
            ]}
          />
        </div>
      </section>

      <FAQSection faqs={FAQS} />
      <CTASection title="See your own home in 3D" subtitle={SITE.commitment} />
    </PageShell>
  );
}
