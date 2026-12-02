import type { Metadata } from 'next';
import { getAuthor } from './authors';
import { getArticleUrl } from './articles';
import { SITE_CONFIG } from './site-config';
import { NewsArticle } from './types';

export function buildOrganizationAndWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'NewsMediaOrganization',
        '@id': `${SITE_CONFIG.url}/#organization`,
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_CONFIG.url}/icon.svg`,
          width: 512,
          height: 512,
        },
        sameAs: [
          'https://twitter.com/mediafornews',
          'https://www.linkedin.com/company/mediafornews',
          'https://github.com/mediafornews',
        ],
        publishingPrinciples: `${SITE_CONFIG.url}/about`,
        correctionsPolicy: `${SITE_CONFIG.url}/about#corrections`,
        ethicsPolicy: `${SITE_CONFIG.url}/about#ethics`,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_CONFIG.url}/#website`,
        url: SITE_CONFIG.url,
        name: SITE_CONFIG.name,
        description: SITE_CONFIG.taglineEn,
        publisher: {
          '@id': `${SITE_CONFIG.url}/#organization`,
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${SITE_CONFIG.url}/search?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };
}

export function buildNewsArticleJsonLd(article: NewsArticle) {
  const author = getAuthor(article.authorId);
  const articlePath = getArticleUrl(article);
  const fullUrl = `${SITE_CONFIG.url}${articlePath}`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'NewsArticle',
      '@id': `${fullUrl}#article`,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': fullUrl,
      },
      headline: article.title,
      description: article.directAnswer || article.excerpt,
      image: [article.coverImage],
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      inLanguage: article.lang === 'ta' ? 'ta-IN' : 'en-US',
      articleSection: article.categoryLabel,
      keywords: article.tags.join(', '),
      isAccessibleForFree: true,
      ...(article.sources?.length
        ? { citation: article.sources.map((s) => ({ '@type': 'CreativeWork', name: s.name, url: s.url })) }
        : {}),
      author: {
        '@type': 'Person',
        name: article.lang === 'ta' ? author.nameTa : author.name,
        jobTitle: article.lang === 'ta' ? author.roleTa : author.role,
        url: `${SITE_CONFIG.url}/about`,
      },
      publisher: {
        '@id': `${SITE_CONFIG.url}/#organization`,
      },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.aeo-headline', '.aeo-direct-answer'],
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: article.lang === 'ta' ? 'முகப்பு (தமிழ்)' : 'Home',
          item: article.lang === 'ta' ? `${SITE_CONFIG.url}/tamil` : SITE_CONFIG.url,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: article.categoryLabel,
          item:
            article.lang === 'ta'
              ? `${SITE_CONFIG.url}/tamil/category/${article.category}`
              : `${SITE_CONFIG.url}/category/${article.category}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: article.title,
          item: fullUrl,
        },
      ],
    },
  ];

  if (article.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: article.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

/**
 * Canonical plus hreflang for an article. A page that sets `alternates` replaces
 * the root layout's `languages` map entirely, so translation pairs need it here.
 */
export function buildArticleAlternates(article: NewsArticle): Metadata['alternates'] {
  const canonical = `${SITE_CONFIG.url}${getArticleUrl(article)}`;
  if (!article.translationPath) return { canonical };

  const ownPath = getArticleUrl(article);
  const enPath = article.lang === 'en' ? ownPath : article.translationPath;
  const taPath = article.lang === 'ta' ? ownPath : article.translationPath;

  return {
    canonical,
    languages: {
      en: `${SITE_CONFIG.url}${enPath}`,
      ta: `${SITE_CONFIG.url}${taPath}`,
      'x-default': `${SITE_CONFIG.url}${enPath}`,
    },
  };
}

/** CollectionPage + ItemList for an archive, so listing pages describe what they list. */
export function buildCollectionPageJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  lang: 'en' | 'ta';
  articles: NewsArticle[];
}) {
  const url = `${SITE_CONFIG.url}${opts.path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${url}#collection`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: opts.lang === 'ta' ? 'ta-IN' : 'en-US',
    isPartOf: { '@id': `${SITE_CONFIG.url}/#website` },
    publisher: { '@id': `${SITE_CONFIG.url}/#organization` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: opts.articles.length,
      itemListElement: opts.articles.slice(0, 20).map((a, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${SITE_CONFIG.url}${getArticleUrl(a)}`,
        name: a.title,
      })),
    },
  };
}

/** Trim a description to a length search results will actually show. */
export function metaDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[,;:.\s]+$/, '')}\u2026`;
}
