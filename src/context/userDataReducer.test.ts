import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  EMPTY_USER_DATA,
  itemKey,
  sanitizeUserData,
  userDataReducer,
  type UserDataState,
} from './userDataReducer';
import type { ItemRef } from '../types/content';

const EVENT: ItemRef = {
  kind: 'event',
  lang: 'da',
  title: 'Berlinmuren',
  displayTitle: 'Berlinmuren',
  year: 1989,
};
const PERSON: ItemRef = {
  kind: 'person',
  lang: 'en',
  title: 'Marie Curie',
  displayTitle: 'Marie Curie',
};

test('itemKey separates events, people and languages', () => {
  assert.notEqual(itemKey(EVENT), itemKey({ ...EVENT, kind: 'person' }));
  assert.notEqual(itemKey(EVENT), itemKey({ ...EVENT, lang: 'en' }));
});

test('toggleFavorite adds an item, then removes it on the second call', () => {
  const added = userDataReducer(EMPTY_USER_DATA, { type: 'toggleFavorite', item: EVENT });
  assert.equal(added.favorites.length, 1);
  const removed = userDataReducer(added, { type: 'toggleFavorite', item: EVENT });
  assert.equal(removed.favorites.length, 0);
});

test('setRating stores a value, clamps it to 1-5, and null clears it', () => {
  let state: UserDataState = userDataReducer(EMPTY_USER_DATA, {
    type: 'setRating',
    item: EVENT,
    value: 4,
  });
  assert.equal(state.ratings[itemKey(EVENT)].value, 4);

  state = userDataReducer(state, { type: 'setRating', item: EVENT, value: 9 });
  assert.equal(state.ratings[itemKey(EVENT)].value, 5);

  state = userDataReducer(state, { type: 'setRating', item: EVENT, value: 0 });
  assert.equal(state.ratings[itemKey(EVENT)].value, 1);

  state = userDataReducer(state, { type: 'setRating', item: EVENT, value: null });
  assert.equal(state.ratings[itemKey(EVENT)], undefined);
});

test('createCollection trims the name and ignores an empty name', () => {
  const created = userDataReducer(EMPTY_USER_DATA, {
    type: 'createCollection',
    id: 'c1',
    name: '  Krige  ',
    description: ' ',
    createdAt: '2026-01-01T00:00:00Z',
  });
  assert.equal(created.collections[0].name, 'Krige');
  assert.equal(created.collections[0].description, '');

  const ignored = userDataReducer(EMPTY_USER_DATA, {
    type: 'createCollection',
    id: 'c2',
    name: '   ',
    description: '',
    createdAt: '2026-01-01T00:00:00Z',
  });
  assert.equal(ignored.collections.length, 0);
});

test('addToCollection does not add the same item twice', () => {
  let state = userDataReducer(EMPTY_USER_DATA, {
    type: 'createCollection',
    id: 'c1',
    name: 'Test',
    description: '',
    createdAt: 'now',
  });
  state = userDataReducer(state, { type: 'addToCollection', id: 'c1', item: EVENT });
  state = userDataReducer(state, { type: 'addToCollection', id: 'c1', item: EVENT });
  assert.equal(state.collections[0].items.length, 1);
});

test('removeFromCollection, updateCollection and deleteCollection work on the right collection', () => {
  let state = userDataReducer(EMPTY_USER_DATA, {
    type: 'createCollection',
    id: 'a',
    name: 'A',
    description: '',
    createdAt: 'now',
  });
  state = userDataReducer(state, {
    type: 'createCollection',
    id: 'b',
    name: 'B',
    description: '',
    createdAt: 'now',
  });
  state = userDataReducer(state, { type: 'addToCollection', id: 'a', item: EVENT });
  state = userDataReducer(state, { type: 'addToCollection', id: 'b', item: EVENT });

  state = userDataReducer(state, { type: 'removeFromCollection', id: 'a', key: itemKey(EVENT) });
  assert.equal(state.collections.find(c => c.id === 'a')?.items.length, 0);
  assert.equal(state.collections.find(c => c.id === 'b')?.items.length, 1);

  state = userDataReducer(state, {
    type: 'updateCollection',
    id: 'b',
    name: 'Ny navn',
    description: 'x',
  });
  assert.equal(state.collections.find(c => c.id === 'b')?.name, 'Ny navn');

  state = userDataReducer(state, { type: 'deleteCollection', id: 'a' });
  assert.deepEqual(
    state.collections.map(c => c.id),
    ['b']
  );
});

test('sanitizeUserData keeps valid data and drops malformed entries', () => {
  const raw = {
    favorites: [EVENT, { kind: 'alien', lang: 'da', title: 'x', displayTitle: 'x' }, 'nonsense'],
    ratings: {
      [itemKey(EVENT)]: { value: 3, item: EVENT },
      broken: { value: 'high', item: EVENT },
    },
    collections: [
      { id: 'c1', name: 'Gyldig', description: '', createdAt: 'now', items: [PERSON, null] },
      { id: 42, name: 'Ugyldig' },
    ],
  };
  const state = sanitizeUserData(raw);
  assert.equal(state.favorites.length, 1);
  assert.deepEqual(Object.keys(state.ratings), [itemKey(EVENT)]);
  assert.equal(state.collections.length, 1);
  assert.equal(state.collections[0].items.length, 1);
});

test('sanitizeUserData returns empty data for anything that is not an object', () => {
  assert.deepEqual(sanitizeUserData(null), EMPTY_USER_DATA);
  assert.deepEqual(sanitizeUserData('hello'), EMPTY_USER_DATA);
});
