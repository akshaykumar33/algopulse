var topKFrequent = function(words, k) {
  const freq = new Map();
  for (let i = 0; i < words.length; i++) {
    freq.set(words[i], (freq.get(words[i]) || 0) + 1);
  }
  const uniq = Array.from(freq.keys());
  uniq.sort((a, b) => {
    const d = freq.get(b) - freq.get(a);
    if (d !== 0) return d;
    return a < b ? -1 : (a > b ? 1 : 0);
  });
  return uniq.slice(0, k);
};
