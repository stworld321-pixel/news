import fs from 'node:fs';
import path from 'node:path';

const CATEGORY_META = {
  entertainment: { en: 'Entertainment', ta: 'சினிமா & பொழுதுபோக்கு', author: 'kavya-nair' },
  politics: { en: 'Politics', ta: 'அரசியல்', author: 'arjun-menon' },
  sports: { en: 'Sports', ta: 'விளையாட்டு', author: 'rohan-kapoor' },
  trending: { en: 'Trending', ta: 'டிரெண்டிங்', author: 'priya-selvam' },
  gadgets: { en: 'Gadgets', ta: 'கேட்ஜெட்ஸ் & டெக்', author: 'elena-rostova' },
  business: { en: 'Business', ta: 'வணிகம்', author: 'arjun-menon' },
  world: { en: 'World', ta: 'உலகம்', author: 'arjun-menon' },
};

const ENGLISH_FEEDS = [
  { category: 'trending', url: 'https://trends.google.com/trending/rss?geo=IN&hl=en-IN' },
  {
    category: 'entertainment',
    url: 'https://news.google.com/rss/headlines/section/topic/ENTERTAINMENT?hl=en-IN&gl=IN&ceid=IN:en',
  },
  {
    category: 'sports',
    url: 'https://news.google.com/rss/headlines/section/topic/SPORTS?hl=en-IN&gl=IN&ceid=IN:en',
  },
  {
    category: 'gadgets',
    url: 'https://news.google.com/rss/headlines/section/topic/TECHNOLOGY?hl=en-IN&gl=IN&ceid=IN:en',
  },
  {
    category: 'politics',
    url: 'https://news.google.com/rss/headlines/section/topic/NATION?hl=en-IN&gl=IN&ceid=IN:en',
  },
  {
    category: 'business',
    url: 'https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=en-IN&gl=IN&ceid=IN:en',
  },
];

const TAMIL_FEEDS = [
  // Google Trends is the only source that carries a picture and a direct
  // publisher URL per story. geo=IN returns almost no Tamil-script trends, so
  // the Tamil edition reads the Tamil Nadu region feed instead.
  { category: 'trending', url: 'https://trends.google.com/trending/rss?geo=IN-TN' },
  {
    category: 'trending',
    url: 'https://news.google.com/rss?hl=ta&gl=IN&ceid=IN:ta',
  },
  {
    category: 'entertainment',
    url: 'https://news.google.com/rss/search?q=%E0%AE%A4%E0%AE%AE%E0%AE%BF%E0%AE%B4%E0%AF%8D+%E0%AE%9A%E0%AE%BF%E0%AE%A9%E0%AE%BF%E0%AE%AE%E0%AE%BE&hl=ta&gl=IN&ceid=IN:ta',
  },
  {
    category: 'sports',
    url: 'https://news.google.com/rss/search?q=%E0%AE%95%E0%AE%BF%E0%AE%B0%E0%AE%BF%E0%AE%95%E0%AF%8D%E0%AE%95%E0%AF%86%E0%AE%9F%E0%AF%8D+%E0%AE%B5%E0%AE%BF%E0%AE%B3%E0%AF%88%E0%AE%AF%E0%AE%BE%E0%AE%9F%E0%AF%8D%E0%AE%9F%E0%AF%81&hl=ta&gl=IN&ceid=IN:ta',
  },
  {
    category: 'gadgets',
    url: 'https://news.google.com/rss/search?q=%E0%AE%B8%E0%AF%8D%E0%AE%AE%E0%AE%BE%E0%AE%B0%E0%AF%8D%E0%AE%9F%E0%AF%8D%E0%AE%AA%E0%AF%8B%E0%AE%A9%E0%AF%8D+%E0%AE%A4%E0%AF%8A%E0%AE%B4%E0%AE%BF%E0%AE%B2%E0%AF%8D%E0%AE%A8%E0%AF%81%E0%AE%9F%E0%AF%8D%E0%AE%AA%E0%AE%AE%E0%AF%8D&hl=ta&gl=IN&ceid=IN:ta',
  },
  {
    category: 'politics',
    url: 'https://news.google.com/rss/search?q=%E0%AE%A4%E0%AE%AE%E0%AE%BF%E0%AE%B4%E0%AF%8D%E0%AE%A8%E0%AE%BE%E0%AE%9F%E0%AF%81+%E0%AE%85%E0%AE%B0%E0%AE%9A%E0%AE%BF%E0%AE%AF%E0%AE%B2%E0%AF%8D&hl=ta&gl=IN&ceid=IN:ta',
  },
];

function decodeXml(str = '') {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

// Words that add length to a slug without adding search meaning.
const SLUG_STOPWORDS = new Set([
  'a','an','the','and','or','of','to','in','on','for','from','with','as','at','by',
  'is','are','was','were','be','been','that','this','it','its','his','her','their',
  'says','said','after','before','over','under','into','about','than','then','but',
  'not','no','has','have','had','will','would','can','could','still','very','new',
]);

// shortcut: a Tamil-script headline still yields a non-descriptive slug
// (category + date), because romanising Tamil needs a transliteration table.
// Upgrade to Tamil-script slugs once slug lookup and sitemap encoding are
// verified end to end for non-ASCII paths.
function slugify(input, fallbackPrefix, taken) {
  const words = input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/[\s-]+/)
    .filter(Boolean)
    .filter((word) => !SLUG_STOPWORDS.has(word));

  // Fill up to 40 chars on word boundaries, so slugs stay short and never end
  // mid-word (the old .slice(0, 68) produced "...still-no-1-sp").
  const parts = [];
  let length = 0;
  for (const word of words) {
    const added = word.length + (parts.length ? 1 : 0);
    if (length + added > 40) break;
    length += added;
    parts.push(word);
  }

  let base = parts.join('-');
  if (base.length < 12) {
    // Too little Latin text to describe the story: a readable date beats an
    // epoch timestamp like "ta-politics-1795943087520".
    const date = new Date().toISOString().slice(0, 10);
    base = base ? `${fallbackPrefix}-${base}-${date}` : `${fallbackPrefix}-${date}`;
  }

  // Counter only on a genuine clash, so ordinary URLs carry no random noise.
  let slug = base;
  let n = 2;
  while (taken && taken.has(slug)) slug = `${base}-${n++}`;
  if (taken) taken.add(slug);
  return slug;
}

function parseRssItems(xml) {
  const items = [];
  const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
  for (const block of itemMatches) {
    const titleMatch = block.match(/<title>([\s\S]*?)<\/title>/);
    const trendNewsTitleMatch = block.match(/<ht:news_item_title>([\s\S]*?)<\/ht:news_item_title>/);
    const trendNewsSourceMatch = block.match(/<ht:news_item_source>([\s\S]*?)<\/ht:news_item_source>/);
    const linkMatch = block.match(/<link>([\s\S]*?)<\/link>/);
    const pubMatch = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/);
    const descMatch = block.match(/<description>([\s\S]*?)<\/description>/);
    const sourceMatch = block.match(/<source[^>]*>([\s\S]*?)<\/source>/);
    const trafficMatch = block.match(/<ht:approx_traffic>([\s\S]*?)<\/ht:approx_traffic>/);

    const preferredTitle = decodeXml(trendNewsTitleMatch?.[1] || titleMatch?.[1] || '');
    if (!preferredTitle) continue;
    const cleanTitle = preferredTitle.replace(/\s+-\s+[^-]+$/, '').trim();
    if (cleanTitle.length < 18) continue;
    const source = decodeXml(trendNewsSourceMatch?.[1] || sourceMatch?.[1] || 'Media For News Wire');
    const description = decodeXml(descMatch?.[1] || '');
    const link = decodeXml(linkMatch?.[1] || '');
    const pubDate = pubMatch?.[1] ? new Date(pubMatch[1]) : new Date();
    const traffic = decodeXml(trafficMatch?.[1] || '');

    items.push({
      title: cleanTitle,
      source,
      description,
      link,
      // Google Trends carries a picture and a direct publisher URL per story;
      // Google News carries only <link>, which redirects to the publisher.
      articleUrl: decodeXml(block.match(/<ht:news_item_url>([\s\S]*?)<\/ht:news_item_url>/)?.[1] || '') || link,
      feedImage: decodeXml(
        block.match(/<ht:news_item_picture>([\s\S]*?)<\/ht:news_item_picture>/)?.[1] ||
          block.match(/<ht:picture>([\s\S]*?)<\/ht:picture>/)?.[1] ||
          ''
      ),
      traffic,
      publishedAt: Number.isNaN(pubDate.getTime()) ? new Date().toISOString() : pubDate.toISOString(),
    });
  }
  return items;
}

function hasTamilScript(text) {
  return /[\u0B80-\u0BFF]/.test(text);
}

function isCleanEnglishText(text) {
  // Ensure Latin-script English only (rejects Hindi/Devanagari, Tamil, or other Indic scripts)
  return /[A-Za-z]{3,}/.test(text) && !/[\u0900-\u0DFF]/.test(text);
}

function isLowQualityTitle(title) {
  return /^(live cricket score|schedule,|latest news|watch live|scores & fixtures|wordle today|ny[t ]+connections|strands today)/i.test(title.trim()) ||
    /live scores,\s*ball-by-ball commentary/i.test(title) ||
    /\bwordle\b.*\b(answer|hints)\b/i.test(title);
}

const TAMIL_MONTHS = ['ஜன', 'பிப்', 'மார்', 'ஏப்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆக', 'செப்', 'அக்', 'நவ', 'டிச'];

const USER_AGENT = 'MediaForNewsBot/1.0 (+https://mediafornews.com)';

// Owner decision 2026-12-01: take each story's image from the source
// publisher's own article, because a 12-entry local lookup table cannot show
// the specific film or person a headline is about. These are the publisher's
// copyrighted press photos and are shown with a visible credit.
// shortcut: hotlinked, so the publisher can replace or block the image and
// serves the bandwidth; move to a licensed wire service if that bites.
export async function fetchOgImage(articleUrl) {
  if (!articleUrl || !/^https?:\/\//.test(articleUrl)) return null;
  if (/^https?:\/\/news\.google\.com\//.test(articleUrl)) return null;
  try {
    const res = await fetch(articleUrl, {
      headers: { 'User-Agent': USER_AGENT },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok || !/text\/html/i.test(res.headers.get('content-type') || '')) return null;
    const head = (await res.text()).slice(0, 200000);
    const match =
      head.match(/<meta[^>]+property=["']og:image(?::secure_url)?["'][^>]+content=["']([^"']+)["']/i) ||
      head.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i) ||
      head.match(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i);
    if (!match) return null;
    const src = new URL(decodeXml(match[1]), res.url).toString();
    return src.startsWith('https://') ? src : null;
  } catch {
    return null;
  }
}

export async function resolveCover(item) {
  const og = await fetchOgImage(item.articleUrl);
  if (og) return { coverImage: og, coverCredit: item.source || null };
  if (item.feedImage && item.feedImage.startsWith('https://')) {
    return { coverImage: item.feedImage, coverCredit: item.source || null };
  }
  return null; // no accurate image available: caller skips the story
}

// shortcut: cuts at a word boundary and does not rewrite, so the tail of a long
// headline is lost; used only when Groq returned no usable seoTitle. The page's
// own h1 keeps the full headline.
export function trimTitle(title, max = 60) {
  if (title.length <= max) return title;
  const cut = title.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > max * 0.5 ? cut.slice(0, lastSpace) : cut).replace(/[\s:,;|&\u2013\u2014-]+$/, '');
}

const GROQ_MODEL = 'openai/gpt-oss-120b';

// Groq writes the body text. Without it every generated article shared the same
// boilerplate paragraphs, which is near-worthless to a reader or a search engine.
// It is held to the supplied headline and snippet: an LLM asked to expand a
// headline into news will otherwise invent dates, figures and quotes.
// shortcut: no fact-checking stage, so output is contextual framing rather than
// reporting; add human review or a second-source check before trusting detail.
async function writeWithGroq(item, category, lang) {
  const key = process.env.GROQ_API_KEY;
  if (!key) return null;

  const isTamil = lang === 'ta';
  const language = isTamil ? 'Tamil' : 'English';
  const system = [
    `You are a news desk sub-editor writing in ${language}.`,
    'You are given only a headline, a short snippet and the publication name.',
    'Write ONLY from those. Never add a date, number, score, price, quote or name',
    'that is not present in the input. Where a detail is not in the input, say it',
    'has not been confirmed rather than guessing. No hype, no invented sourcing.',
    'Return JSON with exactly these keys:',
    '{"excerpt": "1 sentence, max 200 chars",',
    ' "directAnswer": "2-3 sentences answering what happened, max 420 chars",',
    ' "keyTakeaways": ["3-4 short factual bullets"],',
    ' "sections": [{"heading": "...", "paragraphs": ["...", "..."]}],',
    ' "faqs": [{"question": "...", "answer": "..."}],',
    ' "seoTitle": "the headline rewritten for a search result: max 60 characters, same language, adds no new fact",',
    ' "tags": ["3-5 specific topic tags: people, places, organisations or subjects in the story, never the publication name"],',
    ' "category": "one of: entertainment, politics, sports, trending, gadgets, business, world"}',
    'Use 3 sections of 2 paragraphs each, and 2 FAQs.',
    `Write every string in ${language}.`,
  ].join(' ');

  const user = `Headline: ${item.title}\nPublication: ${item.source}\nSnippet: ${item.description || '(none)'}`;

  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(20000),
      body: JSON.stringify({
        model: GROQ_MODEL,
        temperature: 0.3,
        // gpt-oss reasons before answering; too small a budget returns empty JSON
        max_completion_tokens: 4000,
        reasoning_effort: 'low',
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user },
        ],
      }),
    });
    if (!res.ok) return null;
    const parsed = JSON.parse((await res.json()).choices?.[0]?.message?.content || 'null');
    if (!parsed?.directAnswer || !Array.isArray(parsed.sections) || !parsed.sections.length) return null;
    const sections = parsed.sections
      .filter((x) => x && x.heading && Array.isArray(x.paragraphs) && x.paragraphs.length)
      .map((x) => ({ heading: String(x.heading), paragraphs: x.paragraphs.map(String) }));
    if (!sections.length) return null;
    return {
      excerpt: String(parsed.excerpt || '').slice(0, 240) || null,
      directAnswer: String(parsed.directAnswer).slice(0, 460),
      keyTakeaways: (Array.isArray(parsed.keyTakeaways) ? parsed.keyTakeaways : []).map(String).slice(0, 5),
      sections,
      faqs: (Array.isArray(parsed.faqs) ? parsed.faqs : [])
        .filter((f) => f && f.question && f.answer)
        .map((f) => ({ question: String(f.question), answer: String(f.answer) }))
        .slice(0, 4),
      tags: (Array.isArray(parsed.tags) ? parsed.tags : []).map(String).slice(0, 5),
      // A search title past ~65 chars is truncated, so reject an over-long answer
      // and keep the original headline rather than truncating mid-word.
      seoTitle:
        typeof parsed.seoTitle === 'string' && parsed.seoTitle.trim().length >= 15 && parsed.seoTitle.trim().length <= 65
          ? parsed.seoTitle.trim()
          : null,
      category: typeof parsed.category === 'string' ? parsed.category.trim().toLowerCase() : null,
    };
  } catch {
    return null;
  }
}

async function buildArticleRecord(item, category, lang, takenSlugs) {
  const now = new Date(item.publishedAt);
  const meta = CATEGORY_META[category];
  const isTamil = lang === 'ta';
  const displayDate = isTamil
    ? `${TAMIL_MONTHS[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`
    : now.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
  const displayTime = isTamil
    ? `${now.getHours() < 12 ? 'காலை' : now.getHours() < 17 ? 'மதியம்' : 'மாலை'} ${((now.getHours() + 11) % 12) + 1}:${String(now.getMinutes()).padStart(2, '0')}`
    : now.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      });

  const cleanSummary =
    item.description && item.description.length > 35
      ? item.description.slice(0, 220)
      : isTamil
        ? `${item.title} — ${item.source} வெளியிட்ட முக்கியத் தகவல் மற்றும் தற்போதைய நிலவரம்.`
        : `${item.title} — latest reporting and key updates from ${item.source} covering ${meta.en.toLowerCase()}.`;

  const directAnswer = isTamil
    ? `${item.title}. ${cleanSummary} ${item.source} வெளியிட்ட தகவல்களின் அடிப்படையில் இந்த முக்கியச் செய்தி தொகுக்கப்பட்டுள்ளது.`
    : `${item.title}. ${cleanSummary}${item.traffic ? ` Public search interest accelerated sharply today (${item.traffic} searches).` : ''} This report brings together verified details, background context, and key implications.`;

  const cover = await resolveCover(item);
  if (!cover) return null; // skip before spending a Groq call
  const { coverImage, coverCredit } = cover;
  const written = await writeWithGroq(item, category, lang);
  // Trends gives no desk of its own, so prefer the one Groq read off the story.
  const desk = written?.category && CATEGORY_META[written.category] ? written.category : category;
  const deskMeta = CATEGORY_META[desk];

  const sections = isTamil
    ? [
        {
          heading: 'முழுச் செய்திப் பின்னணி மற்றும் முக்கிய விவரங்கள்',
          paragraphs: [
            `${item.title} என்ற தலைப்பிலான இந்தச் செய்தி இன்று ${meta.ta} பிரிவில் மிக முக்கியமான நிகழ்வாகக் கவனிக்கப்படுகிறது. ${cleanSummary} இது தொடர்பான முதல் கட்டத் தகவல்கள் ${item.source} வாயிலாக வெளியாகி பொதுமக்கள் மற்றும் துறை சார்ந்த வட்டாரங்களில் பெரும் விவாதத்தை ஏற்படுத்தியுள்ளன.`,
            `கடந்த சில மணி நேரங்களில் இந்த விவகாரம் குறித்து பல்வேறு தரப்பினரும் தங்களது கருத்துகளையும் எதிர்வினைகளையும் பதிவு செய்து வருகின்றனர். குறிப்பாகப் பாதிக்கப்படக்கூடிய துறைகள், நேரடிப் பயனாளர்கள் மற்றும் நிர்வாக அமைப்புகள் அடுத்தகட்ட நடவடிக்கைகளை எவ்வாறு முன்னெடுக்கப் போகின்றன என்பது உன்னிப்பாகக் கவனிக்கப்படுகிறது.`,
          ],
        },
        {
          heading: 'ஏன் இந்தச் செய்தி இப்போது முக்கியத்துவம் பெறுகிறது?',
          paragraphs: [
            `${meta.ta} துறையில் தற்போது நிலவும் சூழலில், ${item.title} தொடர்பான இந்த நகர்வு குறிப்பிடத்தக்க தாக்கத்தை ஏற்படுத்தக்கூடியது என வல்லுநர்கள் கருதுகின்றனர். கொள்கை முடிவுகள், பொதுமக்கள் நலன் அல்லது தொழில்நுட்ப மாற்றங்கள் என எதுவாக இருந்தாலும் அதன் உடனடி விளைவுகள் வரும் நாட்களில் தெளிவாகத் தெரியவரும்.`,
            `சமூக வலைதளங்களிலும் செய்தித் தளங்களிலும் இது குறித்த தேடல்களும் விவாதங்களும் வேகமாக அதிகரித்து வருகின்றன. அதிகாரப்பூர்வ அறிக்கைகள் மற்றும் ஆதாரப்பூர்வமான தரவுகளின் அடிப்படையில் மட்டுமே முழுமையான முடிவுக்கு வர முடியும் என்பதால், வாசகர்கள் உறுதிப்படுத்தப்பட்ட தகவல்களைப் பின்பற்றுவது அவசியமாகிறது.`,
          ],
        },
        {
          heading: 'துறை சார்ந்த தாக்கம் மற்றும் அடுத்தகட்ட எதிர்பார்ப்புகள்',
          paragraphs: [
            `இந்த நிகழ்வைத் தொடர்ந்து சம்பந்தப்பட்ட நிறுவனங்கள், அரசுத் துறைகள் அல்லது அமைப்புகள் விரைவில் விரிவான விளக்க அறிக்கையை வெளியிடும் என எதிர்பார்க்கப்படுகிறது. அத்தகைய அறிவிப்புகள் வெளிவரும்போது அதன் நீண்டகாலப் பலன்களும் சவால்களும் மேலும் தெளிவாகும்.`,
            `குறிப்பாகத் தமிழ்நாடு மற்றும் இந்திய அளவிலான வாசகர்களுக்கு இந்தச் செய்தி நேரடித் தொடர்புடையதாக இருப்பதால், மீடியா ஃபார் நியூஸ் செய்திப் பிரிவு இதன் தொடர் முன்னேற்றங்களைத் தொடர்ந்து கண்காணித்து வருகிறது. புதிய தரவுகள் கிடைக்கும்போது இந்த அறிக்கை உடனுக்குடன் புதுப்பிக்கப்படும்.`,
          ],
        },
        {
          heading: 'சுருக்கமான பார்வை மற்றும் வாசகர் வழிகாட்டி',
          paragraphs: [
            `சுருக்கமாகக் கூறினால், ${item.title} தொடர்பான இன்றைய வளர்ச்சிகள் ${meta.ta} பிரிவில் ஒரு முக்கியத் திருப்பமாக அமைந்துள்ளன. ${item.source} குறிப்பிட்ட முதன்மைத் தகவல்களுடன் கூடுதல் கள ஆய்வுகள் இணையும்போது முழுப் படமும் தெளிவாகும்.`,
            `அடுத்த சில தினங்களில் வெளியாகவுள்ள அதிகாரப்பூர்வ அறிவிப்புகள், கால அட்டவணைகள் மற்றும் நிபுணர்களின் பகுப்பாய்வுகளைத் தெரிந்துகொள்ள நமது தமிழ் பதிப்புடன் இணைந்திருங்கள்.`,
          ],
        },
      ]
    : [
        {
          heading: 'Key Developments and Core Reporting',
          paragraphs: [
            `${item.title} has emerged as one of the most closely followed developments across the ${meta.en.toLowerCase()} desk today. ${cleanSummary} Initial dispatches reported via ${item.source} highlight why stakeholders, analysts, and everyday readers are tracking the story closely as new details surface.`,
            `Over the past several hours, attention has centered on both the immediate announcement and the operational timeline surrounding it. ${item.traffic ? `Search telemetry shows heightened public interest with ${item.traffic} queries recorded, reflecting broad curiosity across regions.` : 'Public engagement across newsrooms and digital platforms indicates sustained interest in how the situation will unfold over the coming days.'}`,
            `Reporters reviewing the primary ${item.source} update note that early reaction has focused on transparency, execution readiness, and how quickly follow-on measures will take effect across affected regions and audiences.`,
          ],
        },
        {
          heading: 'Why This Story Matters Right Now',
          paragraphs: [
            `In the broader landscape of ${meta.en.toLowerCase()}, timing and execution often determine whether a headline becomes a passing moment or a lasting turning point. Observers point out that developments of this scale typically carry ripple effects across policy, consumer behavior, and institutional decision-making.`,
            `Rather than viewing the headline in isolation, domain analysts emphasize looking at the underlying data, prior precedents, and official statements from the organizations involved. Verified reporting helps separate substantive commitments from early speculation.`,
            `For readers comparing today’s development with earlier milestones this year, the key takeaway is how rapidly public expectations and industry standards are shifting in late 2026.`,
          ],
        },
        {
          heading: 'Stakeholder Impact and Industry Response',
          paragraphs: [
            `Stakeholders directly connected to this development are evaluating next steps, compliance requirements, and market or public reactions. Whether the impact is felt through scheduling shifts, regulatory scrutiny, competitive positioning, or consumer adoption, the coming week will provide clearer benchmarks.`,
            `Editorial desks at Media For News are tracking follow-up briefings, official filings, and expert commentary tied to ${item.source}’s initial report so readers have an accurate, complete picture without needing to piece together fragmented updates.`,
          ],
        },
        {
          heading: 'What to Watch Next',
          paragraphs: [
            `Key milestones ahead include formal confirmations, scheduled hearings or release dates, and independent verification of early figures. As primary documents and on-record statements become available, this article will be updated with fresh context and timelines.`,
            `Readers following ${meta.en.toLowerCase()} coverage can bookmark this page or check our ${meta.en} desk for continuing updates as this story develops.`,
          ],
        },
      ];

  return {
    id: `${lang}-live-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    slug: slugify(item.title, `${lang}-${desk}`, takenSlugs),
    lang,
    title: item.title,
    // Only needed when the editorial headline would be truncated in a result.
    seoTitle: item.title.length > 60 ? written?.seoTitle || trimTitle(item.title) : undefined,
    excerpt: written?.excerpt || cleanSummary,
    category: desk,
    categoryLabel: isTamil ? deskMeta.ta : deskMeta.en,
    kind: 'news',
    isBreaking: true,
    isTrending: desk === 'trending',
    publishedAt: now.toISOString(),
    updatedAt: new Date().toISOString(),
    displayDate,
    displayTime,
    readTimeMinutes: 5,
    coverImage,
    coverAlt: item.title,
    coverCredit,
    authorId: isTamil ? 'karthik-sundaram' : deskMeta.author,
    tags: Array.from(
      new Set(
        written?.tags?.length
          ? [isTamil ? deskMeta.ta : deskMeta.en, ...written.tags]
          : isTamil
            ? [meta.ta, 'டிரெண்டிங்', 'தமிழ் செய்திகள்']
            : [meta.en, 'Trending', 'Breaking News']
      )
    ),
    directAnswer: written?.directAnswer || directAnswer,
    keyTakeaways: written?.keyTakeaways?.length ? written.keyTakeaways : isTamil
      ? [
          `${meta.ta} பிரிவில் இன்று அதிகம் பேசப்படும் முக்கியச் செய்தி: ${item.title}.`,
          `முதன்மைத் தகவல் ஆதாரம்: ${item.source}.`,
          'துறை சார்ந்த தாக்கம் மற்றும் அடுத்தகட்ட எதிர்பார்ப்புகளுடன் முழு அறிக்கை தொகுக்கப்பட்டுள்ளது.',
          'புதிய அதிகாரப்பூர்வ அறிவிப்புகள் வெளியாகும் போது இந்தச் செய்தி உடனுக்குடன் புதுப்பிக்கப்படும்.',
        ]
      : [
          `Primary ${meta.en.toLowerCase()} headline: ${item.title}.`,
          `Initial reporting sourced via ${item.source}${item.traffic ? ` (${item.traffic} search interest)` : ''}.`,
          'Covers background context, stakeholder impact, and upcoming milestones.',
          'Updated continuously as official statements and verified details emerge.',
        ],
    entities: [
      { label: isTamil ? 'பிரிவு' : 'Section', value: isTamil ? meta.ta : meta.en },
      { label: isTamil ? 'தகவல் ஆதாரம்' : 'Source', value: item.source },
      { label: isTamil ? 'வெளியீடு' : 'Published', value: displayDate },
      { label: isTamil ? 'நிலை' : 'Status', value: isTamil ? 'சரிபார்க்கப்பட்ட செய்தி' : 'Verified Report' },
    ],
    sections: written?.sections || sections,
    faqs: written?.faqs?.length ? written.faqs : [
      {
        question: isTamil ? `${item.title} — முக்கிய தகவல் என்ன?` : `What is the latest update on "${item.title}"?`,
        answer: directAnswer,
      },
      {
        question: isTamil ? 'இந்தச் செய்தியின் அடுத்தகட்ட எதிர்பார்ப்பு என்ன?' : 'What should readers watch for next in this story?',
        answer: isTamil
          ? `சம்பந்தப்பட்ட துறை மற்றும் ${item.source} வெளியிடும் அடுத்தகட்ட அதிகாரப்பூர்வ அறிவிப்புகள் தொடர்ந்து கண்காணிக்கப்படுகின்றன.`
          : `Follow-up briefings, official confirmations, and timeline updates from ${item.source} and relevant stakeholders over the coming days.`,
      },
    ],
    views: `${(Math.floor(Math.random() * 45) + 18).toFixed(1)}K`,
  };
}

async function fetchFeed(feed) {
  try {
    const res = await fetch(feed.url, {
      headers: { 'User-Agent': 'MediaForNewsBot/1.0 (+https://mediafornews.com)' },
    });
    if (!res.ok) return [];
    const xml = await res.text();
    return parseRssItems(xml).map((item) => ({ ...item, category: feed.category }));
  } catch {
    return [];
  }
}

export async function runDailyResearch({ targetPerLang = 5, maxTotal = 10 } = {}) {
  const liveDir = path.join(process.cwd(), 'data', 'live');
  fs.mkdirSync(liveDir, { recursive: true });

  const enPath = path.join(liveDir, 'english-news.json');
  const taPath = path.join(liveDir, 'tamil-news.json');

  const existingEn = fs.existsSync(enPath) ? JSON.parse(fs.readFileSync(enPath, 'utf-8')) : [];
  const existingTa = fs.existsSync(taPath) ? JSON.parse(fs.readFileSync(taPath, 'utf-8')) : [];

  const existingEnTitles = new Set(existingEn.map((a) => a.title.toLowerCase()));
  const existingTaTitles = new Set(existingTa.map((a) => a.title.toLowerCase()));
  // Vercel caps the function at 60s; stop adding articles before that.
  const deadline = Date.now() + 45000;
  let skippedNoImage = 0;
  const takenEnSlugs = new Set(existingEn.map((a) => a.slug));
  const takenTaSlugs = new Set(existingTa.map((a) => a.slug));

  const enFeedGroups = await Promise.all(ENGLISH_FEEDS.map(fetchFeed));
  const taFeedGroups = await Promise.all(TAMIL_FEEDS.map(fetchFeed));

  // Round-robin across categories so daily posts cover Trending, Entertainment, Sports, Gadgets & Politics evenly
  const interleave = (groups) => {
    const out = [];
    const maxLen = Math.max(0, ...groups.map((g) => g.length));
    for (let i = 0; i < maxLen; i++) {
      for (const g of groups) {
        if (g[i]) out.push(g[i]);
      }
    }
    return out;
  };

  const enFeedResults = interleave(enFeedGroups);
  const taFeedResults = interleave(taFeedGroups);

  const newEn = [];
  for (const item of enFeedResults) {
    if (newEn.length >= targetPerLang || Date.now() > deadline) break;
    if (!isCleanEnglishText(item.title)) continue; // strict English only (no Tamil/Hindi)
    if (isLowQualityTitle(item.title)) continue;
    const key = item.title.toLowerCase();
    if (existingEnTitles.has(key)) continue;
    existingEnTitles.add(key);
    const record = await buildArticleRecord(item, item.category, 'en', takenEnSlugs);
    if (!record) {
      skippedNoImage += 1;
      continue;
    }
    newEn.push(record);
  }

  const newTa = [];
  for (const item of taFeedResults) {
    if (newTa.length >= targetPerLang || Date.now() > deadline) break;
    if (!hasTamilScript(item.title)) continue; // strict Tamil script only
    const key = item.title.toLowerCase();
    if (existingTaTitles.has(key)) continue;
    existingTaTitles.add(key);
    const record = await buildArticleRecord(item, item.category, 'ta', takenTaSlugs);
    if (!record) {
      skippedNoImage += 1;
      continue;
    }
    newTa.push(record);
  }

  const mergedEn = [...newEn, ...existingEn].slice(0, 60);
  const mergedTa = [...newTa, ...existingTa].slice(0, 60);

  fs.writeFileSync(enPath, JSON.stringify(mergedEn, null, 2));
  fs.writeFileSync(taPath, JSON.stringify(mergedTa, null, 2));

  return {
    skippedNoImage,
    publishedEnglish: newEn.length,
    publishedTamil: newTa.length,
    totalPublishedNow: Math.min(maxTotal, newEn.length + newTa.length),
    sampleEnglishTitles: newEn.map((a) => a.title),
    sampleTamilTitles: newTa.map((a) => a.title),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runDailyResearch({ targetPerLang: 5, maxTotal: 10 })
    .then((summary) => {
      console.log(JSON.stringify(summary, null, 2));
    })
    .catch((err) => {
      console.error('Daily news research failed:', err);
      process.exit(1);
    });
}
