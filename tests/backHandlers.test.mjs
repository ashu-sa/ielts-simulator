import test from 'node:test';
import assert from 'node:assert/strict';
import { closeTopOverlay, pushBackHandler } from '../src/lib/backHandlers.js';

test('back closes the topmost overlay first, then falls through to navigation', () => {
  const order = [];
  const removeFirst = pushBackHandler(() => order.push('first'));
  const removeSecond = pushBackHandler(() => order.push('second'));

  assert.equal(closeTopOverlay(), true);
  assert.deepEqual(order, ['second']);

  removeSecond();
  assert.equal(closeTopOverlay(), true);
  assert.deepEqual(order, ['second', 'first']);

  assert.equal(closeTopOverlay(), false);
  removeFirst();
  assert.equal(closeTopOverlay(), false);
});

test('unregistering a middle overlay keeps the remaining stack order intact', () => {
  const order = [];
  const removeA = pushBackHandler(() => order.push('A'));
  const removeB = pushBackHandler(() => order.push('B'));
  const removeC = pushBackHandler(() => order.push('C'));

  removeB();
  assert.equal(closeTopOverlay(), true);
  assert.deepEqual(order, ['C']);
  assert.equal(closeTopOverlay(), true);
  assert.deepEqual(order, ['C', 'A']);
  assert.equal(closeTopOverlay(), false);
  removeA();
  removeC();
});
