import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatYear, type Translate } from './format';

const fakeT: Translate = (key, vars) => (key === 'year_bc' ? `${vars?.n} f.Kr.` : key);

test('positive years are shown as plain numbers', () => {
  assert.equal(formatYear(1945, fakeT), '1945');
});

test('years before Christ are shown with the absolute value and the BC label', () => {
  assert.equal(formatYear(-221, fakeT), '221 f.Kr.');
});
