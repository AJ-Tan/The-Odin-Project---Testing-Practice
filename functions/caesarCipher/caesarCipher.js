const ceasarCipher = (str, index) => {
  if (typeof str !== "string" || typeof index !== "number") return null;

  const splitStr = str.split("");
  const transformStr = splitStr
    .map((s) => {
      let charCode = s.charCodeAt(0);
      let newCharCode = charCode + index;
      let lowerCode, upperCode;

      if (charCode > 64 && charCode <= 90) {
        lowerCode = 64;
        upperCode = 90;
      } else if (charCode > 96 && charCode <= 122) {
        lowerCode = 96;
        upperCode = 122;
      } else {
        return s;
      }

      if (newCharCode > upperCode) {
        newCharCode = lowerCode + (newCharCode % upperCode);
      }

      return String.fromCharCode(newCharCode);
    })
    .join("");

  return transformStr;
};

module.exports = ceasarCipher;
