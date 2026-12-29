var findNumOfValidWords = function(words, puzzles) {
  const freq = new Map();
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    let mask = 0;
    let bits = 0;
    for (let j = 0; j < w.length; j++) {
      const bit = 1 << (w.charCodeAt(j) - 97);
      if ((mask & bit) === 0) {
        mask |= bit;
        bits++;
        if (bits > 7) break;
      }
    }
    if (bits <= 7) {
      freq.set(mask, (freq.get(mask) || 0) + 1);
    }
  }
  const ans = new Array(puzzles.length);
  for (let i = 0; i < puzzles.length; i++) {
    const p = puzzles[i];
    const first = 1 << (p.charCodeAt(0) - 97);
    let mask = 0;
    for (let j = 1; j < p.length; j++) mask |= 1 << (p.charCodeAt(j) - 97);
    let total = 0;
    let sub = mask;
    while (true) {
      const c = freq.get(sub | first);
      if (c !== undefined) total += c;
      if (sub === 0) break;
      sub = (sub - 1) & mask;
    }
    ans[i] = total;
  }
  return ans;
};
