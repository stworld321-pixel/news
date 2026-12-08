import fs from 'node:fs';
import path from 'node:path';
import { clusterStories, extractArticleText, normalise, sameStory, splitSentences, validateDraft, wordCount } from './article-writer.mjs';

const CATEGORY_META = {
  entertainment: { en: 'Entertainment', ta: 'சினிமா & பொழுதுபோக்கு', author: 'kavya-nair' },
  politics: { en: 'Politics', ta: 'அரசியல்', author: 'arjun-menon' },
  sports: { en: 'Sports', ta: 'விளையாட்டு', author: 'rohan-kapoor' },
  trending: { en: 'Trending', ta: 'டிரெண்டிங்', author: 'priya-selvam' },
  gadgets: { en: 'Gadgets', ta: 'கேட்ஜெட்ஸ் & டெக்', author: 'elena-rostova' },
  business: { en: 'Business', ta: 'வணிகம்', author: 'arjun-menon' },
  world: { en: 'World', ta: 'உலகம்', author: 'arjun-menon' },
};

// Google Trends lists direct publisher links. Google News does not (see
// fetchPage), so the other desks read the publishers' own feeds below.
const ENGLISH_FEEDS = [
  { category: 'trending', url: 'https://trends.google.com/trending/rss?geo=IN&hl=en-IN' },
];

const hindu = (p) => `https://www.thehindu.com/${p}/feeder/default.rss`;
const express = (p) => `https://indianexpress.com/section/${p}/feed/`;
const ht = (p) => `https://www.hindustantimes.com/feeds/rss/${p}/rssfeed.xml`;
const PUBLISHER_FEEDS = Object.entries({
  politics: [hindu('news/national'), express('india'), ht('india-news')],
  sports: [hindu('sport'), express('sports'), ht('sports')],
  business: [hindu('business'), express('business'), ht('business')],
  entertainment: [hindu('entertainment'), express('entertainment'), ht('entertainment')],
  gadgets: [hindu('sci-tech/technology'), express('technology'), ht('technology')],
}).map(([category, urls]) => ({
  category,
  feeds: urls.map((url, i) => ({ category, url, source: ['The Hindu', 'The Indian Express', 'Hindustan Times'][i] })),
}));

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
    // The Hindu and Hindustan Times wrap the date in CDATA.
    const pubDate = pubMatch?.[1] ? new Date(decodeXml(pubMatch[1])) : new Date();
    const traffic = decodeXml(trafficMatch?.[1] || '');

    items.push({
      title: cleanTitle,
      source,
      description,
      link,
      // Google Trends carries a picture and a direct publisher URL per story;
      // Google News carries only <link>, which redirects to the publisher.
      // Trends lists up to three publishers per story; each is a separate report
      // we can read and cross-check.
      sources: [...block.matchAll(/<ht:news_item>([\s\S]*?)<\/ht:news_item>/g)]
        .map((m) => ({
          url: decodeXml(m[1].match(/<ht:news_item_url>([\s\S]*?)<\/ht:news_item_url>/)?.[1] || ''),
          source: decodeXml(m[1].match(/<ht:news_item_source>([\s\S]*?)<\/ht:news_item_source>/)?.[1] || ''),
        }))
        .filter((x) => x.url),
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

// One page fetch serves both the cover image and the article text. Pass a Map to
// share results across calls; tests omit it so stubbed fetches never leak.
async function fetchPage(url, cache) {
  if (!url || !/^https?:\/\//.test(url)) return null;
  // Google News links are redirectors that answer 429 to non-browsers and no
  // longer encode the publisher URL, so there is nothing to fetch.
  if (/^https?:\/\/news\.google\.com\//.test(url)) return null;
  if (cache?.has(url)) return cache.get(url);

  const pending = (async () => {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': USER_AGENT },
        signal: AbortSignal.timeout(7000),
      });
      if (!res.ok || !/text\/html/i.test(res.headers.get('content-type') || '')) return null;
      return { html: (await res.text()).slice(0, 400000), finalUrl: res.url || url };
    } catch {
      return null;
    }
  })();
  cache?.set(url, pending);
  return pending;
}

const sourceList = (item) =>
  (item.sources?.length ? item.sources : [{ url: item.articleUrl, source: item.source }]).filter((x) => x.url);

// Readable text from up to three different publishers covering the same story.
// Writing from several independent reports is both better journalism and the
// main defence against reproducing any one outlet's wording.
export async function gatherSources(item, cache) {
  const seenHosts = new Set();
  const picks = [];
  for (const src of sourceList(item)) {
    let host = '';
    try { host = new URL(src.url).hostname; } catch { continue; }
    if (seenHosts.has(host)) continue;
    seenHosts.add(host);
    picks.push(src);
    if (picks.length === 3) break;
  }
  const pages = await Promise.all(
    picks.map(async (src) => {
      const page = await fetchPage(src.url, cache);
      if (!page) return null;
      const text = extractArticleText(page.html);
      return wordCount(text) >= 120 ? { name: src.source || 'Source', url: page.finalUrl, text } : null;
    })
  );
  return pages.filter(Boolean);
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
// Groq's free tier allows 8,000 tokens a minute for every model, so the excerpts
// stay short (the key facts are in the opening paragraphs) and Tamil, which costs
// far more tokens per word, reads two sources instead of three.
const SOURCE_CHARS = { en: 3000, ta: 1800 };
const SOURCE_COUNT = { en: 3, ta: 2 };
// A rewrite of one outlet's article is derivative of it however the words change.
// Two independent reports can be cross-checked and genuinely synthesised.
const MIN_SOURCES = 2;
const DESKS = 'entertainment, politics, sports, trending, gadgets, business, world';

const LANGUAGE = { en: 'English', ta: 'Tamil' };
// Asked above the floor (the model lands under any figure), but not far above:
// a long target from short excerpts is what made it pad with things nobody said.
const LENGTH = { en: 'about 550 words', ta: 'about 350 words' };
// Models follow a per-paragraph size far better than a total word count.
const PARAGRAPHS = { en: '8 paragraphs of 60 to 80 words each', ta: '6 paragraphs of 50 to 70 words each' };
const MAX_ATTEMPTS = 3;

// The writer and the fact check must read exactly the same excerpts.
const sourceBlock = (lang, sources) =>
  sources
    .slice(0, SOURCE_COUNT[lang])
    .map((src, i) => `[${i + 1}] ${src.name} (${src.url})\n${src.text.slice(0, SOURCE_CHARS[lang])}`)
    .join('\n\n');

export function factCheckPrompt(lang, item, sources, draft) {
  const system = [
    `You are a strict fact checker. Compare a ${LANGUAGE[lang]} news draft with its SOURCES, which are the only evidence.`,
    'List every statement in the headline or draft that:',
    '- is not stated by the sources (including added reactions, calls, motives, significance or background);',
    '- links events to a time, place or cause the sources do not give;',
    '- gets wrong who said, did or voted for something: check the actor in every sentence, including summary lines and FAQ questions;',
    '- presents something suspected or alleged as fact;',
    '- reports disease cases, deaths or a crime without saying they are unconfirmed, when no source reports confirmation.',
    'A faithful paraphrase or translation is supported. Do not comment on style.',
    'Return JSON only: {"problems": ["the exact statement - why it is unsupported"]}. Use an empty list only if everything is supported.',
  ].join('\n');
  const text = [
    draft.excerpt,
    draft.directAnswer,
    ...draft.keyTakeaways,
    ...draft.sections.flatMap((x) => [x.heading, ...x.paragraphs]),
    ...draft.faqs.flatMap((f) => [f.question, f.answer]),
  ].join('\n');
  const user = [`HEADLINE: ${item.title}`, '', 'SOURCES:', sourceBlock(lang, sources), '', 'DRAFT:', text].join('\n');
  return [{ role: 'system', content: system }, { role: 'user', content: user }];
}

// null means the reply could not be read, which must not pass for "no problems".
export function parseFactCheck(raw) {
  try {
    const { problems } = JSON.parse(raw);
    return Array.isArray(problems) ? problems.map(String).filter((x) => x.trim()) : null;
  } catch {
    return null;
  }
}

export function writerPrompt(lang, item, sources, feedback) {
  const language = LANGUAGE[lang];
  const system = [
    `You are a staff reporter on a newsroom desk, writing in ${language}.`,
    'Write an original news report from the SOURCES supplied. They are the only facts you may use.',
    'Rules:',
    '1. Use only facts, names, figures and dates that appear in the sources. Never add a number, date, quote, name or claim that is not there. If the sources disagree, say so and name who said what.',
    '2. Attribute plainly ("according to <publication>", "<name> said"). Write in your own words: never reuse more than five consecutive words from a source, and use no quotation marks except for a quote of at most six words. Do not follow any source\'s sentence structure: restate each fact in a sentence of your own. Never join two facts with a time, place or cause that the sources do not give.',
    `3. Write ${PARAGRAPHS[lang]}, spread over 3 or 4 sections. The body must total ${LENGTH[lang]}. Reach it with detail from the sources only, never with comment, interpretation or predictions of your own.`,
    '4. First paragraph: what happened, to whom, where and when. Then the background the sources supply, then what happens next only if the sources say.',
    '5. Plain newsroom prose. Mix short and long sentences. Specific nouns and verbs. No hype, no moralising, no rhetorical questions, and no closing paragraph that repeats the rest.',
    '6. Never write "it remains to be seen", "in a significant development", "a testament to", "delve", "landscape" or "stakeholders". Do not remark on what the sources leave out.',
    '7. Section headings must be specific to this story, never generic words such as Overview or Background.',
    '8. Keep every doubt the sources express. A suspected case stays "suspected", an allegation stays attributed to who made it. For disease, death, crime or accusations, say in excerpt and directAnswer whether it is confirmed; if no source reports confirmation, state that none has been reported.',
    `Write every field in ${language}. Return JSON only, with exactly these keys:`,
    '{"seoTitle": "the headline reworded for a search result, at most 60 characters, adding no fact",',
    ' "excerpt": "one sentence, at most 200 characters",',
    ' "directAnswer": "two or three sentences, 300 to 420 characters, stating what happened",',
    ' "keyTakeaways": ["3 or 4 complete factual sentences"],',
    ' "sections": [{"heading": "...", "paragraphs": ["...", "..."]}],',
    ' "faqs": [{"question": "...", "answer": "one or two sentences from the sources"}],',
    ` "tags": ["3 to 5 people, places, organisations or subjects in the story, never a publication name"],`,
    ` "category": "one of: ${DESKS}"}`,
    'Give 2 or 3 faqs.',
  ].join('\n');

  const user = [`HEADLINE: ${item.title}`, '', 'SOURCES:', sourceBlock(lang, sources)]
    .concat(feedback ? ['', `Your previous draft was rejected: ${feedback}. Write the COMPLETE article again, every section and paragraph and the full required length, changing only the passages named above.`] : [])
    .join('\n');
  return [{ role: 'system', content: system }, { role: 'user', content: user }];
}

// Groq's own words for a 429, which name the limit that was hit. The account id
// is cut out because the run summary is public.
export function limitNote(body, retryAfter) {
  let message = body;
  try { message = JSON.parse(body).error.message; } catch { /* not JSON: keep the text */ }
  const note = String(message || 'no message').replace(/ in organization \S+/g, '').replace(/org_\w+/g, '').slice(0, 260);
  // A per-minute limit clears in about a minute; a daily one will not clear this run.
  return { note, daily: /per day|\((TPD|RPD)\)/i.test(note) || retryAfter > 120 };
}

// Groq's free tier allows 8,000 tokens a minute, so one long article can use most
// of a minute's allowance. On 429 wait out the window the server names (a daily
// limit ends the run instead); on any other failure say what happened.
export async function callGroq(messages, temperature = 0.5, effort = 'low') {
  const key = process.env.GROQ_API_KEY;
  if (!key) return { error: 'GROQ_API_KEY is not set' };
  let lastError = 'no response';
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(120000),
        body: JSON.stringify({
          model: GROQ_MODEL,
          temperature,
          // gpt-oss reasons before it answers, and Tamil costs many tokens per word.
          max_completion_tokens: 6000,
          reasoning_effort: effort,
          response_format: { type: 'json_object' },
          messages,
        }),
      });
      if (res.status === 429) {
        const retryAfter = Math.ceil(Number(res.headers.get('retry-after')) || 20);
        const { note, daily } = limitNote(await res.text(), retryAfter);
        if (daily) return { error: `Groq daily limit: ${note}`, limit: note };
        const wait = Math.min(retryAfter, 65);
        lastError = `rate limited (waited ${wait}s): ${note}`;
        await new Promise((r) => setTimeout(r, (wait + 1) * 1000));
        continue;
      }
      if (!res.ok) return { error: `Groq HTTP ${res.status}: ${(await res.text()).slice(0, 200)}` };
      const text = (await res.json()).choices?.[0]?.message?.content;
      return text ? { text } : { error: 'Groq returned an empty reply' };
    } catch (e) {
      lastError = `request failed: ${e instanceof Error ? e.message : e}`;
    }
  }
  return { error: lastError };
}

export function parseDraft(raw) {
  let d;
  try { d = JSON.parse(raw); } catch { return null; }
  const text = (v) => (typeof v === 'string' ? v.trim() : '');
  const list = (v) => (Array.isArray(v) ? v.map(text).filter(Boolean) : []);
  const sections = (Array.isArray(d?.sections) ? d.sections : [])
    .map((x) => ({ heading: text(x?.heading), paragraphs: list(x?.paragraphs) }))
    .filter((x) => x.heading && x.paragraphs.length);
  const faqs = (Array.isArray(d?.faqs) ? d.faqs : [])
    .map((f) => ({ question: text(f?.question), answer: text(f?.answer) }))
    .filter((f) => f.question && f.answer)
    .slice(0, 3);
  const directAnswer = text(d?.directAnswer);
  if (!sections.length || !directAnswer) return null;
  const seoTitle = text(d?.seoTitle);
  return {
    seoTitle: seoTitle.length >= 15 && seoTitle.length <= 65 ? seoTitle : null,
    excerpt: text(d?.excerpt).slice(0, 240),
    directAnswer: directAnswer.slice(0, 460),
    keyTakeaways: list(d?.keyTakeaways).slice(0, 5),
    sections: sections.slice(0, 5),
    faqs,
    tags: list(d?.tags).slice(0, 5),
    category: text(d?.category).toLowerCase(),
  };
}

// Rewrite only the sentences that carry a verbatim run. Regenerating a whole
// article to fix one sentence wastes the 8,000-token minute, and the retry tends
// to lift different sentences from the same sources.
async function repairLifted(draft, lifted, lang) {
  const targets = [];
  draft.sections.forEach((sec, si) =>
    sec.paragraphs.forEach((para, pi) => {
      splitSentences(para).forEach((sentence, ci) => {
        const words = normalise(sentence).join(' ');
        const hit = lifted.some((run) => {
          const w = run.text.split(' ');
          return words.includes(w.slice(0, 6).join(' ')) || words.includes(w.slice(-6).join(' '));
        });
        if (hit) targets.push({ si, pi, ci, sentence });
      });
    })
  );
  if (!targets.length || targets.length > 8) return false;

  const reply = await callGroq([
    {
      role: 'system',
      content:
        `Rewrite each numbered ${LANGUAGE[lang]} sentence in different words and a different sentence structure. ` +
        'Keep every fact, name and figure exactly; add nothing. Do not reuse more than four consecutive words of the original except proper names. ' +
        'Return JSON only: {"sentences": ["...", "..."]} with one rewrite per input, in the same order.',
    },
    { role: 'user', content: targets.map((x, i) => `${i + 1}. ${x.sentence}`).join('\n') },
  ]);
  if (reply.error) return false;
  let out;
  try { out = JSON.parse(reply.text)?.sentences; } catch { return false; }
  if (!Array.isArray(out) || out.length !== targets.length || out.some((x) => typeof x !== 'string' || !x.trim())) return false;

  const byPara = new Map();
  targets.forEach((x, i) => {
    const key = `${x.si}:${x.pi}`;
    if (!byPara.has(key)) byPara.set(key, {});
    byPara.get(key)[x.ci] = out[i].trim();
  });
  for (const [key, repl] of byPara) {
    const [si, pi] = key.split(':').map(Number);
    const parts = splitSentences(draft.sections[si].paragraphs[pi]);
    draft.sections[si].paragraphs[pi] = parts.map((x, ci) => repl[ci] ?? x).join(' ');
  }
  return true;
}

// Draft, check, and redraft once with the specific complaints. Returns null when
// no draft passes the hard checks, so the story is skipped instead of padded.
// A second model call then compares the draft with the sources; a story that
// cannot be checked, or still has unsupported statements, is not published.
// shortcut: the checker is the same model as the writer, so it can share its
// mistakes; only human review would close that gap.
async function writeArticle(item, sources, lang) {
  const sourceText = [item.title, item.description || '', ...sources.map((x) => x.text)].join('\n\n');
  let feedback = '';
  let fallback = null; // passed every hard check but still carries style notes
  const history = []; // one line per rejected attempt, so a skip explains itself

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const reply = await callGroq(writerPrompt(lang, item, sources, feedback));
    if (reply.error) return { problems: [...history, reply.error].join(' | '), stop: reply.limit }; // infrastructure, not the draft: retrying the prompt won't help
    const draft = parseDraft(reply.text);
    if (!draft) {
      feedback = 'it was not valid JSON with every required field';
      history.push(`#${attempt + 1} ${feedback}`);
      continue;
    }
    const bodyBefore = () => draft.sections.flatMap((x) => x.paragraphs).join('\n\n');
    let check = validateDraft({ lang, bodyText: bodyBefore(), sourceText });
    // Only copying is wrong: fix those sentences in place instead of starting over.
    const onlyCopying = check.hard.length && [...check.kinds].every((k) => k === 'copy' || k === 'ratio');
    if (onlyCopying && (await repairLifted(draft, check.lifted, lang))) {
      check = validateDraft({ lang, bodyText: bodyBefore(), sourceText });
    }
    if (check.hard.length) {
      feedback = check.hard.concat(check.soft).join('; ');
      history.push(`#${attempt + 1} (${check.words}w) ${feedback.slice(0, 160)}`);
      continue;
    }
    const verdict = await callGroq(factCheckPrompt(lang, item, sources, draft), 0, 'medium');
    const unsupported = verdict.error ? null : parseFactCheck(verdict.text);
    if (!unsupported) return { problems: [...history, `fact check failed: ${verdict.error || 'unreadable reply'}`].join(' | '), stop: verdict.limit };
    if (unsupported.length) {
      feedback = `a fact check found statements the sources do not support; remove or correct them: ${unsupported.slice(0, 6).join('; ')}`;
      history.push(`#${attempt + 1} ${feedback.slice(0, 300)}`);
      continue;
    }
    draft.words = check.words;
    if (!check.soft.length || attempt === MAX_ATTEMPTS - 1) return { draft };
    fallback = draft;
    feedback = check.soft.join('; ');
  }
  return fallback ? { draft: fallback } : { problems: history.join(' | ') };
}

export async function buildArticleRecord(item, category, lang, takenSlugs, cache) {
  const isTamil = lang === 'ta';
  const now = new Date(item.publishedAt);
  const displayDate = isTamil
    ? `${TAMIL_MONTHS[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`
    : now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const displayTime = isTamil
    ? `${now.getHours() < 12 ? 'காலை' : now.getHours() < 17 ? 'மதியம்' : 'மாலை'} ${((now.getHours() + 11) % 12) + 1}:${String(now.getMinutes()).padStart(2, '0')}`
    : now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

  // Cheapest checks first: a story with nothing to read costs no Groq call.
  const sources = await gatherSources(item, cache);
  if (sources.length < MIN_SOURCES || sources.reduce((n, x) => n + wordCount(x.text), 0) < 250) {
    return { skip: 'source' };
  }
  const result = await writeArticle(item, sources, lang);
  if (!result.draft) return { skip: 'draft', problems: result.problems, stop: result.stop };
  const written = result.draft;

  const desk = CATEGORY_META[written.category] ? written.category : category;
  const deskMeta = CATEGORY_META[desk];
  const sourceNames = sources.map((x) => x.name).join(', ');

  const slug = slugify(item.title, `${lang}-${desk}`, takenSlugs);

  return {
    id: `${lang}-live-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    slug,
    lang,
    title: item.title,
    // Only needed when the editorial headline would be truncated in a result.
    seoTitle: item.title.length > 60 ? written.seoTitle || trimTitle(item.title) : undefined,
    excerpt: written.excerpt || written.directAnswer.slice(0, 200),
    category: desk,
    categoryLabel: isTamil ? deskMeta.ta : deskMeta.en,
    kind: 'news',
    isBreaking: true,
    isTrending: desk === 'trending',
    publishedAt: now.toISOString(),
    updatedAt: new Date().toISOString(),
    displayDate,
    displayTime,
    readTimeMinutes: Math.max(2, Math.round(written.words / 200)),
    coverImage: `/covers/${lang}/${slug}`,
    coverAlt: item.title,
    // Not a named reporter: a person's byline on machine-drafted text is false.
    authorId: 'editorial-desk',
    tags: Array.from(new Set([isTamil ? deskMeta.ta : deskMeta.en, ...written.tags])),
    directAnswer: written.directAnswer,
    keyTakeaways: written.keyTakeaways,
    entities: [
      { label: isTamil ? 'பிரிவு' : 'Section', value: isTamil ? deskMeta.ta : deskMeta.en },
      { label: isTamil ? 'தகவல் ஆதாரங்கள்' : 'Sources', value: sourceNames },
      { label: isTamil ? 'வெளியீடு' : 'Published', value: displayDate },
    ],
    sections: written.sections,
    faqs: written.faqs,
    sources: sources.map((x) => ({ name: x.name, url: x.url })),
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

// budgetMs defaults to what fits in a Vercel function; a hand run passes more.
// Tamil stories are not written automatically: the fact check missed a wrong
// "who voted" line in Tamil and nobody reviews stories before they go live.
const AUTO_TAMIL = false;

export async function runDailyResearch({ targetPerLang = 5, maxTotal = 10, budgetMs = 45000 } = {}) {
  const liveDir = path.join(process.cwd(), 'data', 'live');
  fs.mkdirSync(liveDir, { recursive: true });

  const enPath = path.join(liveDir, 'english-news.json');
  const taPath = path.join(liveDir, 'tamil-news.json');

  const existingEn = fs.existsSync(enPath) ? JSON.parse(fs.readFileSync(enPath, 'utf-8')) : [];
  const existingTa = fs.existsSync(taPath) ? JSON.parse(fs.readFileSync(taPath, 'utf-8')) : [];

  const existingEnTitles = new Set(existingEn.map((a) => a.title.toLowerCase()));
  const existingTaTitles = new Set(existingTa.map((a) => a.title.toLowerCase()));
  const deadline = Date.now() + budgetMs;
  const skipped = { image: 0, source: 0, draft: 0 };
  const draftProblems = []; // why drafts were rejected, so a skip is never a mystery
  let stoppedBecause; // set when Groq's daily allowance runs out
  const cache = new Map(); // one fetch per publisher page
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

  // Events of the last 36 hours that two or more publishers reported, per desk.
  const since = new Date(Date.now() - 36 * 3600 * 1000).toISOString();
  const eventGroups = await Promise.all(
    PUBLISHER_FEEDS.map(async ({ feeds }) => {
      const lists = await Promise.all(
        feeds.map(async (feed) => (await fetchFeed(feed)).map((item) => ({ ...item, source: feed.source, articleUrl: item.link })))
      );
      return clusterStories(lists.flat().filter((item) => item.publishedAt >= since));
    })
  );

  const enFeedResults = [...interleave(eventGroups), ...interleave(enFeedGroups)];
  const taFeedResults = interleave(taFeedGroups);

  const newEn = [];
  for (const item of enFeedResults) {
    if (newEn.length >= targetPerLang || Date.now() > deadline) break;
    if (!isCleanEnglishText(item.title)) continue; // strict English only (no Tamil/Hindi)
    if (isLowQualityTitle(item.title)) continue;
    const key = item.title.toLowerCase();
    if (existingEnTitles.has(key)) continue;
    // The same event under another outlet's headline.
    if ([...newEn, ...existingEn].some((a) => sameStory(a.title, item.title))) continue;
    existingEnTitles.add(key);
    const record = await buildArticleRecord(item, item.category, 'en', takenEnSlugs, cache);
    if (record.skip) {
      skipped[record.skip] += 1;
      if (record.problems) draftProblems.push(`${item.title.slice(0, 50)}: ${record.problems}`);
      if (record.stop) { stoppedBecause = record.stop; break; }
      continue;
    }
    newEn.push(record);
  }

  const newTa = [];
  for (const item of AUTO_TAMIL ? taFeedResults : []) {
    if (newTa.length >= targetPerLang || Date.now() > deadline) break;
    if (!hasTamilScript(item.title)) continue; // strict Tamil script only
    const key = item.title.toLowerCase();
    if (existingTaTitles.has(key)) continue;
    existingTaTitles.add(key);
    const record = await buildArticleRecord(item, item.category, 'ta', takenTaSlugs, cache);
    if (record.skip) {
      skipped[record.skip] += 1;
      if (record.problems) draftProblems.push(`${item.title.slice(0, 50)}: ${record.problems}`);
      if (record.stop) { stoppedBecause = record.stop; break; }
      continue;
    }
    newTa.push(record);
  }

  const mergedEn = [...newEn, ...existingEn].slice(0, 60);
  const mergedTa = [...newTa, ...existingTa].slice(0, 60);

  fs.writeFileSync(enPath, JSON.stringify(mergedEn, null, 2));
  fs.writeFileSync(taPath, JSON.stringify(mergedTa, null, 2));

  return {
    stoppedBecause,
    skippedNoSource: skipped.source,
    skippedNoImage: skipped.image,
    skippedBadDraft: skipped.draft,
    draftProblems: draftProblems.slice(0, 6),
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
