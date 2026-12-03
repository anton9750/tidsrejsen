import { test } from 'node:test';
import assert from 'node:assert/strict';
import { eventPath, isLang, itemPath, personPath } from './links';

test('event and person paths encode titles with spaces and slashes', () => {
  assert.equal(eventPath('da', 'Slaget ved Waterloo'), '/begivenhed/da/Slaget%20ved%20Waterloo');
  assert.equal(personPath('en', 'AC/DC'), '/person/en/AC%2FDC');
});

test('itemPath picks the event or person route', () => {
  assert.equal(
    itemPath({ kind: 'event', lang: 'en', title: 'Apollo 11', displayTitle: 'Apollo 11' }),
    '/begivenhed/en/Apollo%2011'
  );
  assert.equal(
    itemPath({ kind: 'person', lang: 'da', title: 'Marie Curie', displayTitle: 'Marie Curie' }),
    '/person/da/Marie%20Curie'
  );
});

test('isLang accepts only da and en', () => {
  assert.equal(isLang('da'), true);
  assert.equal(isLang('en'), true);
  assert.equal(isLang('de'), false);
  assert.equal(isLang(undefined), false);
});
