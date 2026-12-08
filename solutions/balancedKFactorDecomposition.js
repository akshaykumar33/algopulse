var minDifference = function(n, k) {
  const divs = [];
  for (let d = 1; d * d <= n; d++) {
    if (n % d === 0) {
      divs.push(d);
      if (d * d !== n) divs.push(n / d);
    }
  }
  divs.sort((a, b) => a - b);
  let bestDiff = Infinity;
  let bestArr = null;
  const cur = new Array(k);
  const dfs = (rem, startIdx, step, mn) => {
    if (step === k - 1) {
      if (rem >= divs[startIdx]) {
        const diff = rem - mn;
        if (diff < bestDiff) {
          bestDiff = diff;
          cur[step] = rem;
          bestArr = cur.slice();
        }
      }
      return;
    }
    for (let i = startIdx; i < divs.length; i++) {
      const f = divs[i];
      if (rem % f !== 0) continue;
      if (f * f > rem && rem / f < f) break;
      const newMin = step === 0 ? f : mn;
      if (f - newMin >= bestDiff) break;
      cur[step] = f;
      dfs(rem / f, i, step + 1, newMin);
    }
  };
  dfs(n, 0, 0, Infinity);
  return bestArr;
};
