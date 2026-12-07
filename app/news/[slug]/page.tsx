import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleDetailView } from '@/components/ArticleDetailView';
import { getServerArticleBySlug, getServerArticlesByLang } from '@/lib/server-articles';
import { getAuthor } from '@/lib/authors';
import { isThinArticle } from '@/lib/articles';
import { buildArticleAlternates, buildNewsArticleJsonLd, metaDescription } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  return getServerArticlesByLang('en')
    .filter((a) => a.kind === 'news')
    .map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getServerArticleBySlug(slug, 'en');
  if (!article) return {};

  const author = getAuthor(article.authorId);
  const url = `${SITE_CONFIG.url}/news/${article.slug}`;

  return {
    // absolute: the brand suffix wastes ~17 chars of a headline already over 60
    title: { absolute: article.seoTitle ?? article.title },
    description: metaDescription(article.directAnswer || article.excerpt),
    keywords: article.tags,
    authors: [{ name: author.name }],
    alternates: buildArticleAlternates(article),
    ...(isThinArticle(article) ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: 'article',
      url,
      title: article.title,
      description: metaDescription(article.directAnswer || article.excerpt),
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      section: article.categoryLabel,
      tags: article.tags,
      images: [
        {
          url: article.coverImage,
          width: 1200,
          height: 675,
          alt: article.coverAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
      images: [article.coverImage],
    },
  };
}

export default async function EnglishNewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getServerArticleBySlug(slug, 'en');
  if (!article) notFound();

  const jsonLd = buildNewsArticleJsonLd(article);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticleDetailView article={article} />
    </>
  );
}
