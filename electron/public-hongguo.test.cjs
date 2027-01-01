'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { validateSeriesId } = require('./public-hongguo.cjs');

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
