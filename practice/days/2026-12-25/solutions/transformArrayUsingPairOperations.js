var canTransform = function(source, target) {
  let sumA = 0;
  let sumB = 0;
  const n = source.length;
  for (let i = 0; i < n; i++) {
    sumA += source[i];
    sumB += target[i];
  }
  return sumA === sumB;
};

module.exports = canTransform;
