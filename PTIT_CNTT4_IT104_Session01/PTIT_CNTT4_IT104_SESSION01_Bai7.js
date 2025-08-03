const sumArray = (...Array) => {
  return Array.map((arr) => arr.reduce((sum, val) => sum + val, 0));
};
console.log(sumArray([1,2], [6,7,8], [12,8]));
