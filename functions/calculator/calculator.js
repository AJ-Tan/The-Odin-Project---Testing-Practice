const isValidInput = (...input) => {
  if (input.length < 1) return false;

  for (let i = 0; i < input.length; i++) {
    if (typeof input[i] !== "number") return false;
  }

  return true;
};

const calculator = {
  add: (val1, val2) => {
    if (!isValidInput(val1, val2)) return "Invalid inputs.";
    return val1 + val2;
  },
  subtract: (val1, val2) => {
    if (!isValidInput(val1, val2)) return "Invalid inputs.";
    return val1 - val2;
  },
  multiply: (val1, val2) => {
    if (!isValidInput(val1, val2)) return "Invalid inputs.";
    return val1 * val2;
  },
  divide: (val1, val2) => {
    if (!isValidInput(val1, val2)) return "Invalid inputs.";
    return val1 / val2;
  },
};

module.exports = calculator;
