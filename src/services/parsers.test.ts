import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCommonsPages } from './commons';
import { mapMetObject, parseMetSearch } from './metMuseum';
import { parseBooks } from './openLibrary';
import { mapRestCountry } from './restCountries';
import { parseNearbyArticles, parseWikiSummary } from './wikipedia';

test('parseCommonsPages keeps only image files and builds readable captions', () => {
  const pages = {
    1: {
      title: 'File:Berlin_Wall_1989.jpg',
      imageinfo: [{ thumburl: 'https://x/a.jpg', descriptionurl: 'https://c/a' }],
    },
    2: { title: 'Category:Berlin Wall', imageinfo: [{ thumburl: 'https://x/cat.jpg' }] },
    3: { title: 'File:Document.pdf', imageinfo: [{ thumburl: 'https://x/doc.jpg' }] },
    4: { title: 'File:No_thumb.png' },
  };
  const images = parseCommonsPages(pages, 10);
  assert.equal(images.length, 1);
  assert.equal(images[0].caption, 'Berlin Wall 1989');
  assert.equal(images[0].pageUrl, 'https://c/a');
});

test('parseCommonsPages respects the limit', () => {
  const pages = Object.fromEntries(
    [1, 2, 3].map(n => [
      n,
      { title: `File:${n}.jpg`, imageinfo: [{ thumburl: `https://x/${n}.jpg` }] },
    ])
  );
  assert.equal(parseCommonsPages(pages, 2).length, 2);
});

test('parseMetSearch handles null and missing results', () => {
  assert.deepEqual(parseMetSearch({ objectIDs: null }, 5), []);
  assert.deepEqual(parseMetSearch({ objectIDs: [1, 2, 3] }, 2), [1, 2]);
  assert.deepEqual(parseMetSearch({}, 2), []);
});

test('mapMetObject drops objects without an image', () => {
  assert.equal(mapMetObject({ objectID: 1, title: 'Vase' }), null);
  const mapped = mapMetObject({
    objectID: 7,
    title: 'Vase',
    primaryImageSmall: 'https://img',
    artistDisplayName: '',
  });
  assert.equal(mapped?.artist, undefined);
  assert.equal(mapped?.url, 'https://www.metmuseum.org/art/collection/search/7');
});

test('parseBooks builds cover and link URLs and handles missing authors', () => {
  const [book] = parseBooks([
    { key: '/works/OL1W', title: 'Krig og fred', cover_i: 99, first_publish_year: 1869 },
  ]);
  assert.equal(book.coverUrl, 'https://covers.openlibrary.org/b/id/99-M.jpg');
  assert.equal(book.url, 'https://openlibrary.org/works/OL1W');
  assert.deepEqual(book.authors, []);
  assert.equal(book.year, 1869);
});

test('mapRestCountry reads the Danish name and first capital', () => {
  const country = mapRestCountry({
    name: { common: 'Denmark' },
    flags: { svg: 'https://flags/dk.svg' },
    capital: ['Copenhagen'],
    region: 'Europe',
    population: 5900000,
    translations: { dan: { common: 'Danmark' } },
  });
  assert.deepEqual(country, {
    name: 'Denmark',
    danishName: 'Danmark',
    flagUrl: 'https://flags/dk.svg',
    capital: 'Copenhagen',
    region: 'Europe',
    population: 5900000,
  });
});

test('parseWikiSummary falls back to the requested title', () => {
  const summary = parseWikiSummary('Apollo 11', {});
  assert.equal(summary.displayTitle, 'Apollo 11');
  assert.equal(summary.extract, '');
  assert.equal(summary.thumbnailUrl, undefined);
});

test('parseNearbyArticles reads the geosearch list and ignores other responses', () => {
  const list = parseNearbyArticles({
    query: { geosearch: [{ pageid: 1, title: 'Slot', lat: 57, lon: 10, dist: 120 }] },
  });
  assert.equal(list[0].lon, 10);
  assert.deepEqual(parseNearbyArticles({ error: 'nope' }), []);
});
