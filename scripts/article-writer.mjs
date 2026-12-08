// Pure helpers for turning source pages into an original article and for
// checking a draft before it is published. No network, so all of it is testable.

const NAMED_ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’',
  ldquo: '“', rdquo: '”', hellip: '…',
};

const fromCodePoint = (n) => {
  try { return String.fromCodePoint(n); } catch { return ' '; }
};

export function decodeHtml(str = '') {
  return str
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, name) => NAMED_ENTITIES[name.toLowerCase()] ?? m);
}

export const wordCount = (text) => text.split(/\s+/).filter(Boolean).length;

const BOILERPLATE_START =
  /^(also read|read more|read also|subscribe|sign up|follow us|advertisement|copyright|©|click here|download the app|for more|disclaimer|first published|updated:|published:)/i;

// shortcut: regex extraction, not a readability engine. It keeps the article's
// own <p> blocks and drops short or boilerplate ones, so a paywalled or
// script-rendered page yields too little text and the story is skipped.
// Upgrade to @mozilla/readability if too many real articles come back empty.
export function extractArticleText(html) {
  const cleaned = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|svg|iframe|form|nav|header|footer|aside|figure)\b[\s\S]*?<\/\1>/gi, ' ');
  const scope = (cleaned.match(/<article\b[\s\S]*?<\/article>/i) || [cleaned])[0];

  const seen = new Set();
  const paragraphs = [];
  for (const m of scope.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)) {
    const text = decodeHtml(m[1].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
    if (text.length < 70 || BOILERPLATE_START.test(text) || seen.has(text)) continue;
    seen.add(text);
    paragraphs.push(text);
  }
  return paragraphs.join('\n\n').slice(0, 12000);
}

// Lowercase words with punctuation removed. \p{M} keeps Tamil vowel signs, which
// are combining marks and would otherwise split every word.
const tokens = (text) => text.replace(/[^\p{L}\p{M}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
export const normalise = (text) => tokens(text).map((w) => w.toLowerCase());
// A run of mostly capitalised words and figures ("former RBI governors I G Patel,
// Bimal Jalan and C Rangarajan") is a list of names: it cannot be reworded.
const mostlyNames = (words) =>
  words.filter((w) => /^[\p{Lu}\p{N}]/u.test(w)).length / words.length >= 0.6;

// Where the draft repeats a source word for word. Returns the share of n-word
// runs found in a source, and each verbatim stretch (merged, with its text).
export function ngramOverlap(draft, source, n = 6) {
  const raw = tokens(draft);
  const d = raw.map((w) => w.toLowerCase());
  const s = normalise(source);
  if (d.length < n) return { ratio: 0, longestRun: 0, runs: [] };

  const known = new Set();
  for (let i = 0; i + n <= s.length; i++) known.add(s.slice(i, i + n).join(' '));

  let hits = 0;
  const runs = [];
  let start = -1;
  const close = (end) => {
    if (start >= 0) {
      runs.push({
        words: end - start + n,
        text: d.slice(start, end + n).join(' '),
        names: mostlyNames(raw.slice(start, end + n)),
      });
    }
    start = -1;
  };
  for (let i = 0; i + n <= d.length; i++) {
    if (known.has(d.slice(i, i + n).join(' '))) {
      hits += 1;
      if (start < 0) start = i;
    } else {
      close(i - 1);
    }
  }
  close(d.length - n);
  return {
    ratio: hits / (d.length - n + 1),
    longestRun: runs.reduce((m, r) => Math.max(m, r.words), 0),
    runs,
  };
}

// Figures of two or more digits in the draft that the sources never mention.
export function numbersNotInSource(draft, source) {
  const grab = (t) =>
    new Set((t.match(/\d[\d,]*(?:\.\d+)?/g) || []).map((x) => x.replace(/,/g, '')));
  const known = grab(source);
  return [...grab(draft)].filter((x) => x.replace('.', '').length >= 2 && !known.has(x));
}

// Stock phrases that make a newswire piece read as machine-written filler.
// A style lint, not an AI detector: it cannot tell you who wrote the text.
const FILLER = [
  /in a significant development/i, /it remains to be seen/i, /only time will tell/i,
  /plays? a (crucial|pivotal|vital) role/i, /a testament to/i, /\bdelves?\b/i,
  /evolving landscape/i, /game[- ]changer/i, /fast-paced world/i, /\btapestry\b/i,
  /sheds? light on/i, /it is worth noting/i, /marks a pivotal/i,
  /(has|have) not (yet )?been (confirmed|specified|disclosed)/i, /\bunderscores? the\b/i,
  /further details (are|were) not/i, /\bstakeholders\b/i, /navigat(e|es|ing) the/i,
];

export function fillerPhrases(text) {
  return FILLER.map((re) => (text.match(re) || [])[0]).filter(Boolean);
}

// A Tamil word is longer and denser than an English one: a complete Tamil news
// item runs 220-350 words where the same story in English runs 450-700.
export const MIN_BODY_WORDS = { en: 300, ta: 160 };

// hard problems block publication; soft ones only feed the retry prompt.
export function validateDraft({ lang, bodyText, sourceText }) {
  const hard = [];
  const soft = [];
  const kinds = new Set(); // length | copy | ratio | numbers, so a caller can repair what is repairable

  const words = wordCount(bodyText);
  const min = MIN_BODY_WORDS[lang] ?? MIN_BODY_WORDS.en;
  if (words < min) {
    hard.push(`body is ${words} words; it must be at least ${min}, so develop each paragraph with more of the detail the sources give`);
    kinds.add('length');
  }

  // Measured on 8-word runs: names, titles and rate lists ("the Ministry of Road
  // Transport and Highways", "0, 5, 12, 18 and 28") share shorter runs with any
  // source and cannot be reworded, while a real lift is far longer than that.
  const { runs } = ngramOverlap(bodyText, sourceText);
  const ratio = ngramOverlap(bodyText, sourceText, 8).ratio;
  const lifted = runs.filter((r) => r.words >= 10 && !r.names);
  const longestRun = lifted.reduce((m, r) => Math.max(m, r.words), 0);
  if (lifted.length) {
    const quoted = lifted.slice(0, 3).map((r) => `"${r.text}"`).join(' and ');
    hard.push(`copies source wording word for word (${longestRun} words): ${quoted}; rewrite those sentences in different words`);
    kinds.add('copy');
  }
  if (ratio > 0.02) {
    hard.push(`${(ratio * 100).toFixed(1)}% of the text repeats runs of 8 or more words from the sources; rewrite it`);
    kinds.add('ratio');
  }

  const invented = numbersNotInSource(bodyText, sourceText);
  if (invented.length) {
    hard.push(`uses figures the sources do not contain: ${invented.slice(0, 5).join(', ')}`);
    kinds.add('numbers');
  }

  if (lang === 'en') {
    const filler = fillerPhrases(bodyText);
    if (filler.length) soft.push(`remove stock phrasing: ${filler.slice(0, 5).join('; ')}`);
  }
  return { hard, soft, kinds, lifted, words, ratio, longestRun };
}

const ABBREVIATION = /(?:\b[A-Z]|\b(?:Mr|Mrs|Ms|Dr|Prof|Rs|No|St|Jr|Sr|vs|etc))\.$/;

// Sentences, without splitting at "U.S.", "Dr." or "Rs." as a naive split does.
export function splitSentences(text) {
  const out = [];
  let current = '';
  for (const piece of text.split(/(?<=[.!?।])\s+/)) {
    current = current ? `${current} ${piece}` : piece;
    if (!ABBREVIATION.test(current)) {
      out.push(current);
      current = '';
    }
  }
  if (current) out.push(current);
  return out;
}

// Headline words that say nothing about which event it is.
const COMMON_WORDS = new Set(
  ('the and for with from that this over after amid says said say will has have had are was were its his her their ' +
    'into about than how why what who when where new india indian news live updates today day first more may can ' +
    'supreme high court seeks govt government police minister state centre year over').split(' ')
);
const keyWords = (title) => new Set(normalise(title).filter((w) => w.length > 2 && !COMMON_WORDS.has(w)));

// Two headlines are taken to report one event when they share at least three
// telling words and those make up half of the shorter headline.
export function sameStory(a, b) {
  const x = keyWords(a);
  const y = keyWords(b);
  const shared = [...x].filter((w) => y.has(w)).length;
  return shared >= 3 && shared / Math.min(x.size, y.size) >= 0.5;
}

// Groups publisher feed items into events that at least two outlets reported.
// Each is compared with the first headline only, so a group cannot drift from
// one event to the next. Widest coverage first, then newest.
export function clusterStories(items) {
  const used = new Set();
  const stories = [];
  items.forEach((seed, i) => {
    if (used.has(i)) return;
    const members = [seed];
    items.forEach((other, j) => {
      if (j <= i || used.has(j) || members.some((m) => m.source === other.source)) return;
      if (sameStory(seed.title, other.title)) {
        used.add(j);
        members.push(other);
      }
    });
    if (members.length > 1) {
      stories.push({ ...seed, sources: members.map((m) => ({ url: m.articleUrl, source: m.source })) });
    }
  });
  return stories.sort((a, b) => b.sources.length - a.sources.length || b.publishedAt.localeCompare(a.publishedAt));
}
