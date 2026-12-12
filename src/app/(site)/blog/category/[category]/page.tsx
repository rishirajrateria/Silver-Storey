import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogListPage from '@/features/Blog/BlogListPage';
import { getProjectPageLinks } from '@/lib/db/content';
import {
  BLOG_CATEGORIES,
  CATEGORY_BY_SLUG,
  categoryPath,
  getBlogItemsByCategory,
  getArticle,
  articlePath,
} from '@/lib/blog';
import { categoryMetaTitle } from '@/lib/blog/categories';
import JsonLd from '@/lib/seo/JsonLd';
import { buildMetadata } from '@/lib/seo/metadata';
import {
  breadcrumbSchema,
  graph,
  itemListSchema,
  webPageSchema,
} from '@/lib/seo/schema';

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((c) => ({ category: c.slug }));
}

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const c = CATEGORY_BY_SLUG[category];
  if (!c) return {};
  return buildMetadata({
    title: categoryMetaTitle(c),
    description: c.metaDescription,
    path: categoryPath(c.slug),
  });
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const c = CATEGORY_BY_SLUG[category];
  if (!c) notFound();
  const [posts, projectPages] = await Promise.all([
    getBlogItemsByCategory(c.slug),
    getProjectPageLinks(),
  ]);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: c.name, path: categoryPath(c.slug) },
  ];
  const jsonLd = graph(
    webPageSchema({
      name: c.headline,
      description: c.metaDescription,
      path: categoryPath(c.slug),
      type: 'CollectionPage',
    }),
    breadcrumbSchema(crumbs),
    itemListSchema({
      name: c.name,
      items: posts.map((p) => ({ name: p.title, path: articlePath(p.slug) })),
    }),
  );
  return (
    <>
      <JsonLd data={jsonLd} />
      <BlogListPage
        posts={posts}
        crumbs={crumbs}
        projectPages={projectPages}
        title={c.headline}
        subtitle={c.description}
        intro={c.intro}
        featured={c.featured.flatMap((slug) => {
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
        featuredHeading="Read these first"
        categories={[
          { name: 'All articles', slug: 'all', href: '/blog' },
          ...BLOG_CATEGORIES.map((x) => ({
            name: x.name,
            slug: x.slug,
            href: categoryPath(x.slug),
            active: x.slug === c.slug,
          })),
        ]}
      />
    </>
  );
}
