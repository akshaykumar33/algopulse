var arrayRankTransform = function(arr) {
  const sorted = arr.slice().sort((a, b) => a - b);
  const rank = new Map();
  let r = 1;
  for (let i = 0; i < sorted.length; i++) {
    if (!rank.has(sorted[i])) {
      rank.set(sorted[i], r++);
    }
  }
  const res = new Array(arr.length);
  for (let i = 0; i < arr.length; i++) {
    res[i] = rank.get(arr[i]);
  }
  return res;
};
