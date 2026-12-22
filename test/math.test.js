const test = require('node:test');
const assert = require('node:assert');
const { add, subtract } = require('../src/math');

test('add sums two numbers', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('subtract finds the difference between two numbers', () => {
  assert.strictEqual(subtract(5, 3), 2);
  assert.strictEqual(subtract(3, 5), -2);
  assert.strictEqual(subtract(3, 3), 0);
});
