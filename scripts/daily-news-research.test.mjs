// node --test scripts/daily-news-research.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import { fetchOgImage, resolveCover, trimTitle } from './daily-news-research.mjs';

const realFetch = globalThis.fetch;
const stub = (html, { status = 200, type = 'text/html', url = 'https://pub.example/a' } = {}) => {
  globalThis.fetch = async () => ({
    ok: status >= 200 && status < 300,
    status,
    url,
    headers: { get: (k) => (k.toLowerCase() === 'content-type' ? type : null) },
    text: async () => html,
  });
};
test.afterEach(() => { globalThis.fetch = realFetch; });

test('reads og:image', async () => {
  stub('<head><meta property="og:image" content="https://pub.example/p.jpg"></head>');
  assert.equal(await fetchOgImage('https://pub.example/a'), 'https://pub.example/p.jpg');
});

test('reads reversed attribute order and twitter:image', async () => {
  stub('<meta content="https://pub.example/r.jpg" property="og:image">');
  assert.equal(await fetchOgImage('https://pub.example/a'), 'https://pub.example/r.jpg');
  stub('<meta name="twitter:image" content="https://pub.example/t.jpg">');
  assert.equal(await fetchOgImage('https://pub.example/a'), 'https://pub.example/t.jpg');
});

test('resolves a relative og:image against the final URL', async () => {
  stub('<meta property="og:image" content="/img/x.jpg">', { url: 'https://pub.example/news/story' });
  assert.equal(await fetchOgImage('https://pub.example/a'), 'https://pub.example/img/x.jpg');
});

test('rejects non-https, non-html, errors and missing tags', async () => {
  stub('<meta property="og:image" content="http://pub.example/i.jpg">');
  assert.equal(await fetchOgImage('https://pub.example/a'), null, 'plain http');
  stub('<meta property="og:image" content="data:image/png;base64,AAA">');
  assert.equal(await fetchOgImage('https://pub.example/a'), null, 'data uri');
  stub('{}', { type: 'application/json' });
  assert.equal(await fetchOgImage('https://pub.example/a'), null, 'not html');
  stub('', { status: 404 });
  assert.equal(await fetchOgImage('https://pub.example/a'), null, '404');
  stub('<head></head>');
  assert.equal(await fetchOgImage('https://pub.example/a'), null, 'no og tag');
  assert.equal(await fetchOgImage('ftp://pub.example/a'), null, 'bad scheme');
  assert.equal(await fetchOgImage(''), null, 'empty');
});

test('cascade: og:image wins and carries the publisher credit', async () => {
  stub('<meta property="og:image" content="https://pub.example/og.jpg">');
  assert.deepEqual(
    await resolveCover({ articleUrl: 'https://pub.example/a', feedImage: 'https://tbn/x', source: 'The Hindu' }),
    { coverImage: 'https://pub.example/og.jpg', coverCredit: 'The Hindu' }
  );
});

test('cascade: falls back to the feed image, then gives up', async () => {
  stub('<head></head>');
  assert.deepEqual(
    await resolveCover({ articleUrl: 'https://pub.example/a', feedImage: 'https://tbn/x.jpg', source: 'NDTV' }),
    { coverImage: 'https://tbn/x.jpg', coverCredit: 'NDTV' }
  );
  // No image anywhere must return null so the caller drops the story rather
  // than publishing a photo of something else.
  assert.equal(await resolveCover({ articleUrl: 'https://pub.example/a', feedImage: '', source: 'NDTV' }), null);
  assert.equal(await resolveCover({ articleUrl: '', feedImage: 'http://insecure/x.jpg', source: 'X' }), null);
});

test('trimTitle: unchanged when short, word-boundary cut with clean tail when long', () => {
  assert.equal(trimTitle('Short headline'), 'Short headline');
  const long = 'India Squad Announcement For Sri Lanka ODIs & T20Is Live Updates: Rohit & Bumrah To Play ODIs, No Bhuvneshwar';
  const out = trimTitle(long);
  assert.ok(out.length <= 60, `too long: ${out.length}`);
  assert.ok(long.startsWith(out), 'must be a prefix, never reworded');
  assert.ok(long[out.length] === ' ' || long[out.length] === undefined, 'must not end mid-word');
  assert.ok(!/[\s:,;|&-]$/.test(out), `dirty tail: "${out}"`);
  assert.ok(trimTitle('x'.repeat(80)).length <= 60, 'no spaces at all still capped');
});
