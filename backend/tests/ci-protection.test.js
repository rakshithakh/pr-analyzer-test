import test from 'node:test';
import assert from 'node:assert/strict';

test('CI protection test - intentional failure', () => {
  assert.equal(1, 2);
});
