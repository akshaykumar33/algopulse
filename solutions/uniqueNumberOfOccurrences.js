var uniqueOccurrences = function(arr) {
  const freq = new Map();
  for (let i = 0; i < arr.length; i++) {
    const x = arr[i];
    freq.set(x, (freq.get(x) || 0) + 1);
  }
  const seen = new Set();
  for (const c of freq.values()) {
    if (seen.has(c)) return false;
    seen.add(c);
  }
  return true;
};
