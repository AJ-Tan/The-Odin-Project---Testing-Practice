const capitalize = (str) => {
  let output;
  if (!str) return output;
  const splitSpace = str.split(" ");
  output = splitSpace.map((s) => s[0].toUpperCase() + s.slice(1)).join(" ");

  const splitHyphen = output.split("-");
  output = splitHyphen.map((s) => s[0].toUpperCase() + s.slice(1)).join("-");

  return output;
};

module.exports = capitalize;
