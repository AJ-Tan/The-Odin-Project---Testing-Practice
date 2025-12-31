const capitalize = require("./capitalize");

test("Capitalize simple sentence.", () => {
  expect(capitalize("the dog barks.")).toBe("The Dog Barks.");
});

test("Empty parameter result should be undefined.", () => {
  expect(capitalize()).toBeUndefined();
});

test("Include hyphen sentence.", () => {
  expect(capitalize("the-dog-barks.")).toBe("The-Dog-Barks.");
  expect(capitalize("the dog-barks.")).toBe("The Dog-Barks.");
});
