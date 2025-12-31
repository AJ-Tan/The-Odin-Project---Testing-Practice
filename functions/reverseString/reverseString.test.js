const reverseString = require("./reverseString.js");

test("Valid inputs.", () => {
  expect(reverseString("abc")).toBe("cba");
  expect(reverseString("a bc de f")).toBe("f ed cb a");
  expect(reverseString("abc df 321")).toBe("123 fd cba");
});
