var lexGreaterPermutation = function(s, target) {
  const n = s.length;
  const orig = new Int32Array(26);
  for (let i = 0; i < n; i++) {
    orig[s.charCodeAt(i) - 97]++;
  }
  const cnt = new Int32Array(orig);
  let bestI = -1;
  let bestC = -1;
  for (let i = 0; i < n; i++) {
    const tc = target.charCodeAt(i) - 97;
    for (let c = tc + 1; c < 26; c++) {
      if (cnt[c] > 0) {
        bestI = i;
        bestC = c;
        break;
      }
    }
    if (cnt[tc] === 0) break;
    cnt[tc]--;
  }
  if (bestI === -1) return '';
  const res = new Array(n);
  for (let i = 0; i < bestI; i++) {
    const tc = target.charCodeAt(i) - 97;
    orig[tc]--;
    res[i] = target[i];
  }
  orig[bestC]--;
  res[bestI] = String.fromCharCode(97 + bestC);
  let p = bestI + 1;
  for (let c = 0; c < 26; c++) {
    while (orig[c] > 0) {
      res[p++] = String.fromCharCode(97 + c);
      orig[c]--;
    }
  }
  return res.join('');
};
