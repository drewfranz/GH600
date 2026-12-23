const test = require('node:test');
const assert = require('node:assert');
const { add, subtract, multiply, divide } = require('../src/math');

test('add sums two numbers', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('subtract finds the difference between two numbers', () => {
  assert.strictEqual(subtract(5, 3), 2);
  assert.strictEqual(subtract(3, 5), -2);
  assert.strictEqual(subtract(3, 3), 0);
});

test('multiply returns the product of two positive integers', () => {
  assert.strictEqual(multiply(4, 3), 12);
});

test('multiply returns zero when either operand is zero', () => {
  assert.strictEqual(multiply(0, 7), 0);
  assert.strictEqual(multiply(7, 0), 0);
});

test('multiply returns a negative product when one operand is negative', () => {
  assert.strictEqual(multiply(4, -3), -12);
  assert.strictEqual(multiply(-4, 3), -12);
});

test('multiply returns a positive product when both operands are negative', () => {
  assert.strictEqual(multiply(-4, -3), 12);
});

test('multiply throws a TypeError naming the first argument when it is not an integer', () => {
  for (const value of [2.5, '2', null, undefined, NaN, '']) {
    assert.throws(() => multiply(value, 2), {
      name: 'TypeError',
      message: /first argument/,
    });
  }
});

test('multiply throws a TypeError naming the second argument when it is not an integer', () => {
  for (const value of [2.5, '2', null, undefined, NaN, '']) {
    assert.throws(() => multiply(2, value), {
      name: 'TypeError',
      message: /second argument/,
    });
  }
});

test('divide returns the quotient of two numbers', () => {
  assert.strictEqual(divide(12, 3), 4);
});

test('divide returns a negative quotient when one operand is negative', () => {
  assert.strictEqual(divide(-12, 3), -4);
  assert.strictEqual(divide(12, -3), -4);
});

test('divide returns a fractional quotient when the division is not exact', () => {
  assert.strictEqual(divide(7, 2), 3.5);
});

test('divide throws an Error when the divisor is zero', () => {
  assert.throws(() => divide(7, 0), {
    name: 'Error',
    message: /cannot divide by zero/,
  });
});

test('divide throws an Error when the divisor is negative zero', () => {
  assert.throws(() => divide(7, -0), {
    name: 'Error',
    message: /cannot divide by zero/,
  });
});
