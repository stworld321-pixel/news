// node --test scripts/article-writer.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  clusterStories, decodeHtml, extractArticleText, fillerPhrases, ngramOverlap, numbersNotInSource, splitSentences, validateDraft, wordCount,
} from './article-writer.mjs';

const PAGE = `<html><head><script>var x = "<p>script text that is long enough to be mistaken for a paragraph body</p>";</script></head>
<body><nav><p>Home | Politics | Sport | Entertainment | a navigation line that is long enough to pass a length filter</p></nav>
<article><h1>Title</h1>
<p>The Union government on Tuesday introduced the bill in the Lok Sabha after a long debate, with the opposition demanding a wider discussion.</p>
<p>Also read: five things to know about the delimitation exercise and what it means for southern states in the next decade.</p>
<p>Short.</p>
<p>Officials said the exercise would be completed in two phases, and that states would be consulted before any final seat count is notified to the Election Commission.</p>
<p>Officials said the exercise would be completed in two phases, and that states would be consulted before any final seat count is notified to the Election Commission.</p>
<p>Ministers from three states met on &amp; after Monday, calling the &#8220;consultation&#8221; inadequate and asking for the matter to go to a standing committee first.</p>
</article><footer><p>Copyright 2026 Example Media, all rights reserved, and a long enough line to pass the length filter easily.</p></footer></body></html>`;

test('decodeHtml handles named, decimal and hex entities and ignores junk', () => {
  assert.equal(decodeHtml('a &amp; b &#8217; &#x2019; &nbsp;c &bogus; &#99999999999;'), "a & b ’ ’  c &bogus;  ");
});

test('extractArticleText keeps the article body and drops scripts, nav, footers, boilerplate, short and duplicate lines', () => {
  const text = extractArticleText(PAGE);
  assert.match(text, /introduced the bill in the Lok Sabha/);
  assert.match(text, /completed in two phases/);
  assert.match(text, /“consultation” inadequate/);
  assert.doesNotMatch(text, /script text/);
  assert.doesNotMatch(text, /navigation line/);
  assert.doesNotMatch(text, /Also read/);
  assert.doesNotMatch(text, /Copyright 2026/);
  assert.equal(text.split('completed in two phases').length - 1, 1, 'duplicate paragraph kept once');
  assert.equal(text.split('\n\n').length, 3);
});

test('extractArticleText falls back to the body when there is no <article>', () => {
  const text = extractArticleText('<body><div><p>' + 'word '.repeat(30) + '</p></div></body>');
  assert.ok(wordCount(text) >= 30);
});

test('extractArticleText returns nothing for a script-rendered page', () => {
  assert.equal(extractArticleText('<html><body><div id="root"></div><script>render()</script></body></html>'), '');
});

const SOURCE = 'The finance ministry said on Monday that GST collections rose 11.6 percent in the first seven months of the government, driven by higher consumption and better compliance across the state.';

test('ngramOverlap flags a verbatim copy and passes a real rewrite', () => {
  const copy = ngramOverlap(`Reporters noted that ${SOURCE}`, SOURCE);
  assert.ok(copy.longestRun >= 20, `longest run ${copy.longestRun}`);
  assert.ok(copy.ratio > 0.5);

  const rewrite = ngramOverlap(
    'Tax receipts from GST grew by 11.6 percent over seven months, officials in the finance department reported, crediting stronger spending and more businesses filing on time.',
    SOURCE
  );
  assert.ok(rewrite.longestRun < 6, `rewrite run ${rewrite.longestRun}`);
  assert.equal(rewrite.ratio, 0);
});

test('ngramOverlap works on Tamil, where vowel signs are combining marks', () => {
  const src = 'தமிழ்நாடு அரசு பொறுப்பேற்ற முதல் ஏழு மாதங்களில் ஜிஎஸ்டி வருவாய் கணிசமாக உயர்ந்துள்ளதாக அமைச்சர் தெரிவித்தார் என்று அதிகாரிகள் கூறினர்';
  assert.ok(ngramOverlap(src, src).longestRun >= 12);
  assert.equal(ngramOverlap('வரி வசூல் அதிகரித்ததற்கு நுகர்வு உயர்வே காரணம் என நிதித்துறை விளக்கியது இன்று', src).ratio, 0);
});

test('numbersNotInSource catches invented figures and ignores comma formatting and single digits', () => {
  const src = 'Revenue rose to 1,810 crore and 11.6 percent in 7 months.';
  assert.deepEqual(numbersNotInSource('It reached 1810 crore, up 11.6 percent over 7 months, a 2nd record.', src), []);
  assert.deepEqual(numbersNotInSource('It reached 405 crore and 12.5 percent.', src), ['405', '12.5']);
});

test('fillerPhrases finds stock newswire filler', () => {
  assert.deepEqual(fillerPhrases('The move is a testament to this. It remains to be seen how it goes.').sort(), ['It remains to be seen', 'a testament to']);
  assert.deepEqual(fillerPhrases('The minister announced the plan on Tuesday.'), []);
});

test('validateDraft separates blocking problems from style notes', () => {
  const body = 'Tax receipts grew over seven months, officials said. '.repeat(100);
  const ok = validateDraft({ lang: 'en', bodyText: body + 'x '.repeat(0), sourceText: 'unrelated source text about cricket scores today' });
  assert.deepEqual(ok.hard, []);

  const short = validateDraft({ lang: 'en', bodyText: 'Too short a body.', sourceText: SOURCE });
  assert.match(short.hard[0], /at least 300/);

  const copied = validateDraft({ lang: 'en', bodyText: (SOURCE + ' ').repeat(15), sourceText: SOURCE });
  assert.ok(copied.hard.some((p) => /word for word|repeats runs/.test(p)));
  assert.match(copied.hard.join(' '), /finance ministry said on monday/, 'feedback quotes the offending passage');

  const invented = validateDraft({ lang: 'en', bodyText: 'Receipts hit 9876 crore. '.repeat(120), sourceText: 'unrelated source text about cricket' });
  assert.ok(invented.hard.some((p) => /9876/.test(p)));

  const filler = validateDraft({ lang: 'en', bodyText: 'It is a testament to the team. '.repeat(120), sourceText: 'unrelated' });
  assert.ok(filler.soft.length > 0);
  assert.equal(validateDraft({ lang: 'ta', bodyText: 'x '.repeat(230), sourceText: '' }).hard.length, 0, 'Tamil minimum is lower');
});

test('ngramOverlap returns each verbatim stretch, and short shared names do not trigger the copy check', () => {
  const src = 'Officials at the Ministry of Road Transport and Highways said the new toll rules take effect from the first of April for all national highways.';
  const draft = 'A statement from the Ministry of Road Transport and Highways confirmed that tolls change in April, and drivers should expect higher charges on busy corridors.';
  const { runs, longestRun } = ngramOverlap(draft, src);
  assert.equal(longestRun, 7, 'the shared department name is found, and is short');
  assert.equal(runs[0].text, 'the ministry of road transport and highways');
  const body = (draft + ' ').repeat(40);
  assert.deepEqual(validateDraft({ lang: 'en', bodyText: body, sourceText: src }).hard.filter((p) => /word for word|repeats runs/.test(p)), [], 'a 7-word shared name is not plagiarism');
});

test('a lifted list of names is exempt but a lifted descriptive sentence is not', () => {
  const src = 'The panel included former RBI governors I G Patel, Bimal Jalan and C Rangarajan, who advised the committee. The tax is levied on the value added at each stage of a product supply chain by the seller.';
  const names = validateDraft({ lang: 'en', bodyText: ('Officials noted the panel had former RBI governors I G Patel, Bimal Jalan and C Rangarajan on it. ' + 'Revenue rose over the year, ministers said. '.repeat(0)).repeat(60), sourceText: src });
  assert.ok(!names.hard.some((p) => /word for word/.test(p)), 'names are not flagged');
  const sentence = validateDraft({ lang: 'en', bodyText: 'Analysts explained that it is levied on the value added at each stage of a product supply chain by the seller today. '.repeat(60), sourceText: src });
  assert.ok(sentence.hard.some((p) => /word for word/.test(p)), 'a lifted sentence is flagged');
});

test('splitSentences keeps abbreviations inside their sentence', () => {
  assert.deepEqual(
    splitSentences('The levy hit the U.S. economy. Dr. Rao said Rs. 5 crore was lost! Was it enough? Yes.'),
    ['The levy hit the U.S. economy.', 'Dr. Rao said Rs. 5 crore was lost!', 'Was it enough?', 'Yes.']
  );
  assert.deepEqual(splitSentences('One sentence only'), ['One sentence only']);
});

test('clusterStories: pairs one event across outlets, never two different events', () => {
  const item = (title, source) => ({ title, source, articleUrl: `https://${source}.example/a`, publishedAt: '2026-12-08T01:00:00Z' });
  const out = clusterStories([
    item('Supreme Court seeks Centre reply on NEET seat vacancies', 'hindu'),
    item('NEET vacancies: Supreme Court asks Centre for reply', 'express'),
    item('Supreme Court seeks report on Delhi air pollution', 'ht'),
    item('Rupee closes at record low against dollar', 'hindu'),
  ]);
  assert.equal(out.length, 1);
  assert.deepEqual(out[0].sources.map((x) => x.source), ['hindu', 'express']);
});
