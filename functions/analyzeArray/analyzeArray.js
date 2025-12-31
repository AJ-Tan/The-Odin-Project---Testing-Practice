const analyzeArray = (arr) => {
  if (!Array.isArray(arr)) return null;

  const sortedArr = arr.sort((a, b) => a - b);
  return {
    average: sortedArr[Math.ceil(sortedArr.length / 2)],
    min: sortedArr[0],
    max: sortedArr.slice(-1)[0],
    length: sortedArr.length,
  };
};

module.exports = analyzeArray;
