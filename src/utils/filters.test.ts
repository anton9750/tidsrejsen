import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  filterEvents,
  filtersToParams,
  NO_FILTERS,
  parseFilters,
  uniqueCountries,
} from './filters';
import type { CuratedEvent } from '../types/content';

const EVENTS: CuratedEvent[] = [
  {
    id: 'b',
    year: 1789,
    topic: 'politik',
    country: 'France',
    lat: 0,
    lng: 0,
    title: { da: 'B', en: 'B' },
  },
  {
    id: 'a',
    year: 1066,
    topic: 'krig',
    country: 'United Kingdom',
    lat: 0,
    lng: 0,
    title: { da: 'A', en: 'A' },
  },
  {
    id: 'c',
    year: 1945,
    topic: 'krig',
    country: 'France',
    lat: 0,
    lng: 0,
    title: { da: 'C', en: 'C' },
  },
];

test('parseFilters reads valid values from the URL', () => {
  const params = new URLSearchParams('fra=1000&til=1900&emne=krig&land=France');
  assert.deepEqual(parseFilters(params), {
    from: 1000,
    to: 1900,
    topic: 'krig',
    country: 'France',
  });
});

test('parseFilters ignores unknown topics and malformed years', () => {
  const params = new URLSearchParams('fra=abc&til=1.5&emne=sport');
  assert.deepEqual(parseFilters(params), NO_FILTERS);
});

test('negative years (before Christ) are accepted', () => {
  assert.equal(parseFilters(new URLSearchParams('fra=-500')).from, -500);
});

test('filtersToParams and parseFilters round-trip', () => {
  const filters = { from: 1500, to: null, topic: 'videnskab' as const, country: 'Denmark' };
  assert.deepEqual(parseFilters(filtersToParams(filters)), filters);
});

test('filterEvents returns everything without filters, sorted by year', () => {
  assert.deepEqual(
    filterEvents(EVENTS, NO_FILTERS).map(e => e.id),
    ['a', 'b', 'c']
  );
});

test('filterEvents applies period, topic and country together', () => {
  const result = filterEvents(EVENTS, { from: 1000, to: 1900, topic: null, country: 'France' });
  assert.deepEqual(
    result.map(e => e.id),
    ['b']
  );
  assert.deepEqual(
    filterEvents(EVENTS, { ...NO_FILTERS, topic: 'krig' }).map(e => e.id),
    ['a', 'c']
  );
});

test('uniqueCountries returns each country once, sorted', () => {
  assert.deepEqual(uniqueCountries(EVENTS), ['France', 'United Kingdom']);
});
