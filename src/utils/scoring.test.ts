import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculatePoints, MAX_POINTS_PER_ROUND } from './scoring';

test('exact year gives full points', () => {
  assert.equal(calculatePoints(1849, 1849), MAX_POINTS_PER_ROUND);
});

test('each year of difference costs one point', () => {
  assert.equal(calculatePoints(1859, 1849), 90);
  assert.equal(calculatePoints(1839, 1849), 90);
});

test('points never go below zero', () => {
  assert.equal(calculatePoints(3000, 1000), 0);
});
