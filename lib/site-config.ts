import { CategoryMeta, CategorySlug } from './types';

export const SITE_CONFIG = {
  name: 'Media For News',
  shortName: 'Media For News',
  taglineEn: 'Breaking Entertainment, Politics, Sports, Trending & Gadgets Intelligence',
  taglineTa: 'சினிமா, அரசியல், விளையாட்டு, டிரெண்டிங் & கேட்ஜெட்ஸ் நேரலை செய்திகள்',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://media-for-news.vercel.app').replace(/\/$/, ''),
  twitterHandle: '@mediafornews',
  email: 'editorial@mediafornews.com',
  themeColor: '#DB2777',
  editionLabelEn: 'EDITION: ENGLISH GLOBAL',
  editionLabelTa: 'பதிப்பு: தமிழ் (TAMIL EDITION)',
};

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'entertainment',
    nameEn: 'Entertainment',
    nameTa: 'சினிமா & பொழுதுபோக்கு',
    descriptionEn:
      'Breaking cinema releases, OTT streaming premieres, box office reports, music charts, and celebrity exclusives.',
    descriptionTa:
      'தமிழ் மற்றும் உலக சினிமா செய்திகள், ஓடிடி வெளியீடுகள், பாக்ஸ் ஆபீஸ் வசூல் நிலவரம் மற்றும் திரைத்துறை தகவல்கள்.',
    colorClass: 'bg-pink-600 text-white',
  },
  {
    slug: 'politics',
    nameEn: 'Politics',
    nameTa: 'அரசியல்',
    descriptionEn:
      'National and regional policy shifts, parliamentary updates, elections, diplomatic summits, and governance analysis.',
    descriptionTa:
      'தமிழ்நாடு, இந்திய மற்றும் உலக அரசியல் நகர்வுகள், சட்டமன்றம், நாடாளுமன்ற முடிவுகள் மற்றும் தேர்தல் பகுப்பாய்வுகள்.',
    colorClass: 'bg-indigo-600 text-white',
  },
  {
    slug: 'sports',
    nameEn: 'Sports',
    nameTa: 'விளையாட்டு',
    descriptionEn:
      'Live cricket scores, IPL & ICC tournaments, football leagues, chess championships, athletics, and tactical breakdowns.',
    descriptionTa:
      'கிரிக்கெட், ஐபிஎல், கால்பந்து, செஸ் மற்றும் ஒலிம்பிக் விளையாட்டு போட்டிகளின் உடனுக்குடன் செய்திகள் மற்றும் புள்ளிவிவரங்கள்.',
    colorClass: 'bg-emerald-600 text-white',
  },
  {
    slug: 'trending',
    nameEn: 'Trending',
    nameTa: 'டிரெண்டிங்',
    descriptionEn:
      'What the internet is talking about right now: viral moments, social media surges, cultural debates, and Discover spikes.',
    descriptionTa:
      'இணையத்தில் தற்போது வைரலாகும் செய்திகள், சமூக வலைதள விவாதங்கள் மற்றும் டிரெண்டிங் நிகழ்வுகள்.',
    colorClass: 'bg-fuchsia-600 text-white',
  },
  {
    slug: 'gadgets',
    nameEn: 'Gadgets',
    nameTa: 'கேட்ஜெட்ஸ் & டெக்',
    descriptionEn:
      'Smartphone launches, AI hardware, chipsets, laptops, EV tech, wearable reviews, and hands-on lab benchmarks.',
    descriptionTa:
      'புதிய ஸ்மார்ட்போன் அறிமுகங்கள், ஏஐ தொழில்நுட்பம், லேப்டாப் மற்றும் கேட்ஜெட்ஸ் விமர்சனங்கள்.',
    colorClass: 'bg-sky-600 text-white',
  },
  {
    slug: 'business',
    nameEn: 'Business',
    nameTa: 'வணிகம்',
    descriptionEn:
      'Markets, startups, funding rounds, RBI and Fed policy, corporate earnings, and consumer economy trends.',
    descriptionTa:
      'பங்குச் சந்தை, ஸ்டார்ட்அப் நிறுவனங்கள், பொருளாதார கொள்கைகள் மற்றும் தொழில் துறை வளர்ச்சி செய்திகள்.',
    colorClass: 'bg-amber-600 text-white',
  },
  {
    slug: 'world',
    nameEn: 'World',
    nameTa: 'உலகம்',
    descriptionEn:
      'Global geopolitics, international summits, climate accords, science breakthroughs, and cross-border dispatches.',
    descriptionTa:
      'சர்வதேச அரசியல், உலக நாடுகளின் முக்கிய நிகழ்வுகள், அறிவியல் மற்றும் காலநிலை மாற்றச் செய்திகள்.',
    colorClass: 'bg-violet-600 text-white',
  },
];

export function getCategoryMeta(slug: CategorySlug): CategoryMeta {
  return CATEGORIES.find((c) => c.slug === slug) ?? CATEGORIES[0];
}
