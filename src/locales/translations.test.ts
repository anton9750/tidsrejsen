import { test } from 'node:test';
import assert from 'node:assert/strict';
import { da } from './da';
import { en } from './en';
import { interpolate, translate } from './index';

test('every Danish key has a non-empty English translation', () => {
  for (const key of Object.keys(da) as (keyof typeof da)[]) {
    assert.ok(en[key] && en[key].trim().length > 0, `missing English text for ${key}`);
  }
});

test('placeholders are filled and unknown placeholders are left alone', () => {
  assert.equal(interpolate('Runde {n} af {total}', { n: 2, total: 8 }), 'Runde 2 af 8');
  assert.equal(interpolate('Hej {navn}'), 'Hej {navn}');
});

test('translate returns the text for the chosen language', () => {
  assert.equal(translate('da', 'nav_timeline'), 'Tidslinje');
  assert.equal(translate('en', 'nav_timeline'), 'Timeline');
});
