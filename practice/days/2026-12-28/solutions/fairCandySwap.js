var fairCandySwap = function(aliceSizes, bobSizes) {
  let sumA = 0;
  for (let i = 0; i < aliceSizes.length; i++) sumA += aliceSizes[i];
  let sumB = 0;
  const setB = new Set();
  for (let i = 0; i < bobSizes.length; i++) {
    sumB += bobSizes[i];
    setB.add(bobSizes[i]);
  }
  const diff = (sumA - sumB) / 2;
  for (let i = 0; i < aliceSizes.length; i++) {
    const a = aliceSizes[i];
    const b = a - diff;
    if (setB.has(b)) return [a, b];
  }
  return [];
};
