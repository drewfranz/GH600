function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  if (!Number.isInteger(a)) {
    throw new TypeError('multiply: first argument must be an integer');
  }
  if (!Number.isInteger(b)) {
    throw new TypeError('multiply: second argument must be an integer');
  }
  return a * b;
}

/**
 * Divides the first number by the second.
 * @param {number} a - The dividend.
 * @param {number} b - The divisor. Must not be zero.
 * @returns {number} The quotient of a divided by b.
 * @throws {Error} If b is zero.
 */
function divide(a, b) {
  if (b === 0) {
    throw new Error('divide: cannot divide by zero');
  }
  return a / b;
}

module.exports = { add, subtract, multiply, divide };
