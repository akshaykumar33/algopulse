var validSubstringCount = function(word1, word2) {
  const need = new Int32Array(26);
  let req = 0;
  for (let i = 0; i < word2.length; i++) {
    const c = word2.charCodeAt(i) - 97;
    if (need[c] === 0) req++;
    need[c]++;
  }
  const have = new Int32Array(26);
  let met = 0;
  let l = 0;
  let ans = 0;
  for (let r = 0; r < word1.length; r++) {
    const cr = word1.charCodeAt(r) - 97;
    have[cr]++;
    if (need[cr] > 0 && have[cr] === need[cr]) met++;
    while (met === req) {
      const cl = word1.charCodeAt(l) - 97;
      if (need[cl] > 0 && have[cl] === need[cl]) met--;
      have[cl]--;
      l++;
    }
    ans += l;
  }
  return ans;
};
