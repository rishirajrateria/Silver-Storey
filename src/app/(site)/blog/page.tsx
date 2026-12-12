import type { Metadata } from 'next';
import BlogListPage from '@/features/Blog/BlogListPage';
import { getProjectPageLinks } from '@/lib/db/content';
import {
  getAllBlogItems,
  BLOG_CATEGORIES,
  categoryPath,
  articlePath,
  getArticle,
} from '@/lib/blog';
import JsonLd from '@/lib/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import {
  breadcrumbSchema,
  graph,
  itemListSchema,
  webPageSchema,
} from '@/lib/seo/schema';

export const revalidate = 3600;

const TITLE = 'Kolkata Interior Design Guides: Costs, Materials, Advice';
const DESCRIPTION =
  'Kolkata interior design guides: costs for 2BHK and 3BHK flats, kitchens, materials, vastu and neighbourhood notes. Free 3D design, itemised quotes.';
const INTRO =
  'Practical guides from a Kolkata studio with its workshop in Tangra. They cover what interiors cost in Kolkata flats, which materials survive the monsoon, how to compare quotes and how to plan around society rules and Durga Puja. Prices come from our price book and are indicative until a site measurement.';
const START_HERE = [
  'interior-design-cost-in-india',
  'modular-kitchen-cost-guide',
  'how-long-do-home-interiors-take-2bhk-3bhk',
  'how-to-choose-an-interior-designer-in-india',
];

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/blog',
  keywords: [
    'interior design blog',
    'interior design tips Kolkata',
    'home interior ideas',
    'interior design cost guide',
  ],
});

const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'Blog', path: '/blog' },
];

export default async function BlogPage() {
  const [posts, projectPages] = await Promise.all([
    getAllBlogItems(),
    getProjectPageLinks(),
  ]);
  const jsonLd = graph(
    webPageSchema({
      name: TITLE,
      description: DESCRIPTION,
      path: '/blog',
      type: 'CollectionPage',
    }),
    breadcrumbSchema(CRUMBS),
    itemListSchema({
      name: 'Latest articles',
      items: posts
        .slice(0, 20)
        .map((p) => ({ name: p.title, path: articlePath(p.slug) })),
    }),
  );
  return (
    <>
      <JsonLd data={jsonLd} />
      <BlogListPage
        posts={posts}
        crumbs={CRUMBS}
        projectPages={projectPages}
        title="Kolkata interior design guides"
        subtitle="Costs, materials and local advice for homes and offices in Kolkata and West Bengal."
        intro={INTRO}
        featured={START_HERE.flatMap((slug) => {
          const a = getArticle(slug);
          return a
            ? [
                {
                  title: a.title,
                  description: a.description,
                  href: articlePath(a.slug),
                },
              ]
            : [];
        })}
        categories={BLOG_CATEGORIES.map((c) => ({
          name: c.name,
          slug: c.slug,
          href: categoryPath(c.slug),
        }))}
      />
    </>
  );
}
