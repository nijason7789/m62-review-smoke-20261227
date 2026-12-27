import assert from 'node:assert/strict';
import test from 'node:test';
import { subtotal } from '../src/subtotal.mjs';

test('subtotal includes every item', () => {
  assert.equal(subtotal([2, 3]), 5);
});

test('empty subtotal is zero', () => {
  assert.equal(subtotal([]), 0);
});
