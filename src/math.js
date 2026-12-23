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

module.exports = { add, subtract, multiply };
