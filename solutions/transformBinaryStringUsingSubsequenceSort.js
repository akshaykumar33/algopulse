var transformStr = function(s, strs) {
  const n = s.length;
  const prefS = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    prefS[i + 1] = prefS[i] + (s.charCodeAt(i) === 49 ? 1 : 0);
  }
  const totalOnes = prefS[n];

  const ans = new Array(strs.length);
  for (let idx = 0; idx < strs.length; idx++) {
    const t = strs[idx];
    let ones = 0;
    let qCount = 0;
    let ok = true;
    for (let i = 0; i < n; i++) {
      const ch = t.charCodeAt(i);
      if (ch === 49) ones++;
      else if (ch === 63) qCount++;
      if (ones > prefS[i + 1]) {
        ok = false;
        break;
      }
    }
    if (!ok || ones > totalOnes || ones + qCount < totalOnes) {
      ans[idx] = false;
      continue;
    }

    const qZeros = ones + qCount - totalOnes;
    let curOnes = 0;
    let seenQ = 0;
    for (let i = 0; i < n; i++) {
      const ch = t.charCodeAt(i);
      if (ch === 49) {
        curOnes++;
      } else if (ch === 63) {
        seenQ++;
        if (seenQ > qZeros) curOnes++;
      }
      if (curOnes > prefS[i + 1]) {
        ok = false;
        break;
      }
    }
    ans[idx] = ok;
  }
  return ans;
};

module.exports = transformStr;
