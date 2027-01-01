'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { validateSeriesId, parseEpisodePage } = require('./public-hongguo.cjs');

test('accepts a numeric Hongguo series identifier', () => {
  assert.equal(validateSeriesId('123456789'), '123456789');
});
test('trims whitespace around a numeric series identifier', () => {
  assert.equal(validateSeriesId('  123456789  '), '123456789');
});
test('rejects blank and non-numeric identifiers', () => {
  assert.throws(() => validateSeriesId(''), /valid numeric/);
  assert.throws(() => validateSeriesId('abc123'), /valid numeric/);
  assert.throws(() => validateSeriesId('https://example.com'), /valid numeric/);
});

test('parses a public episode list and normalizes series metadata', () => {
  const html = String.raw`{"series_name":"Example Drama","series_cover":"https:\\u002F\\u002Fcdn.example.com\\u002Fcover.jpg","vid_list":["101","102","103"]}`;
  const result = parseEpisodePage(html, '987654321');
  assert.equal(result.title, 'Example Drama');
  assert.equal(result.episodes.length, 3);
  assert.equal(result.episodes[1].id, '102');
  assert.equal(result.episodes[1].number, 2);
});
test('rejects malformed or oversized episode lists', () => {
  assert.throws(() => parseEpisodePage('{"series_name":"No episodes"}', '12345'), /No public episode list/);
});
