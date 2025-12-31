const ceasarCipher = require("./caesarCipher.js");

test("Valid inputs.", () => {
  expect(ceasarCipher("xyz", 3)).toBe("abc");
  expect(ceasarCipher("HeLLo", 3)).toBe("KhOOr");
  expect(ceasarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});
