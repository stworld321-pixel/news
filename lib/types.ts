export type EditionLang = 'en' | 'ta';

export type CategorySlug =
  | 'entertainment'
  | 'politics'
  | 'sports'
  | 'trending'
  | 'gadgets'
  | 'business'
  | 'world';

export interface CategoryMeta {
  slug: CategorySlug;
  nameEn: string;
  nameTa: string;
  descriptionEn: string;
  descriptionTa: string;
  colorClass: string;
}

export interface Author {
  id: string;
  name: string;
  nameTa: string;
  role: string;
  roleTa: string;
  bio: string;
  bioTa: string;
  avatar: string;
  expertise: string[];
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface NewsArticle {
  id: string;
  slug: string;
  lang: EditionLang;
  title: string;
  /** Shorter headline for <title> when the editorial headline exceeds ~60 chars. */
  seoTitle?: string;
  excerpt: string;
  category: CategorySlug;
  categoryLabel: string;
  kind: 'news' | 'essay';
  isBreaking?: boolean;
  isLeadHero?: boolean;
  isDeveloping?: boolean;
  isTrending?: boolean;
  publishedAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
  displayDate: string;
  displayTime: string;
  readTimeMinutes: number;
  coverImage: string;
  coverAlt: string;
  /** Publisher credit, required when the cover image is the source's own photo. */
  coverCredit?: string;
  /** Publications the report was compiled from, shown and cited on the page. */
  sources?: { name: string; url: string }[];
  authorId: string;
  tags: string[];
  /** Path of the same story in the other edition, e.g. '/tamil/news/foo'. Drives hreflang. */
  translationPath?: string;
  directAnswer: string;
  keyTakeaways: string[];
  entities: { label: string; value: string }[];
  sections: ArticleSection[];
  faqs: ArticleFaq[];
  views?: string;
}

export interface LiveWireItem {
  id: string;
  lang: EditionLang;
  time: string;
  tag: string;
  text: string;
  href: string;
}

export interface RadarEvent {
  id: string;
  lang: EditionLang;
  category: CategorySlug;
  badge: string;
  status: string;
  statusType: 'live' | 'rising' | 'verified';
  date: string;
  title: string;
  summary: string;
  impactScore: number; // out of 10
  region: string;
  keySignals: string[];
  analysis: string;
  href: string;
}
