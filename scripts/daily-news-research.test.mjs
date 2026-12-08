// node --test scripts/daily-news-research.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import { trimTitle, parseFactCheck, limitNote } from './daily-news-research.mjs';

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

test('parseFactCheck: only a real problems list counts; anything else is unchecked', () => {
  assert.deepEqual(parseFactCheck('{"problems": []}'), []);
  assert.deepEqual(parseFactCheck('{"problems": ["x - not in source"]}'), ['x - not in source']);
  assert.equal(parseFactCheck('{}'), null);
  assert.equal(parseFactCheck('not json'), null);
});

test('limitNote: tells a daily limit from a per-minute one and drops the account id', () => {
  const body = (text) => JSON.stringify({ error: { message: text } });
  const day = limitNote(body('Rate limit reached for model `m` in organization `org_abc123` on tokens per day (TPD): Limit 200000'), 30);
  assert.equal(day.daily, true);
  assert.ok(!day.note.includes('org_abc123'));
  assert.equal(limitNote(body('Rate limit reached on tokens per minute (TPM): Limit 8000'), 12).daily, false);
  assert.equal(limitNote('Too Many Requests', 3600).daily, true);
});
