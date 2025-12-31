const calculator = require("./calculator.js");

test("Valid inputs.", () => {
  expect(calculator.add(1, 1)).toBe(2);
  expect(calculator.subtract(3, 1)).toBe(2);
  expect(calculator.multiply(2, 1)).toBe(2);
  expect(calculator.divide(4, 2)).toBe(2);
});

test("Invalid inputs.", () => {
  expect(calculator.add(1, "1")).toBe("Invalid inputs.");
  expect(calculator.subtract("", 1)).toBe("Invalid inputs.");
  expect(calculator.multiply("", "")).toBe("Invalid inputs.");
  expect(calculator.divide()).toBe("Invalid inputs.");
});
