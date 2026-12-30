var isSolvable = function(words, result) {
  const coeff = new Map();
  const leading = new Set();
  const maxLen = result.length;

  for (const w of words) {
    if (w.length > maxLen) return false;
    if (w.length > 1) leading.add(w[0]);
    let p = 1;
    for (let i = w.length - 1; i >= 0; i--) {
      const ch = w[i];
      coeff.set(ch, (coeff.get(ch) || 0) + p);
      p *= 10;
    }
  }

  if (result.length > 1) leading.add(result[0]);
  let p = 1;
  for (let i = result.length - 1; i >= 0; i--) {
    const ch = result[i];
    coeff.set(ch, (coeff.get(ch) || 0) - p);
    p *= 10;
  }

  const chars = [];
  for (const [ch, c] of coeff.entries()) {
    if (c !== 0) chars.push([c, leading.has(ch) ? 1 : 0]);
  }
  if (chars.length === 0) return true;

  chars.sort((a, b) => Math.abs(b[0]) - Math.abs(a[0]));

  const m = chars.length;
  const maxPos = new Array(m + 1).fill(0);
  const maxNeg = new Array(m + 1).fill(0);
  for (let i = m - 1; i >= 0; i--) {
    const c = chars[i][0];
    maxPos[i] = maxPos[i + 1] + (c > 0 ? c * 9 : 0);
    maxNeg[i] = maxNeg[i + 1] + (c < 0 ? c * 9 : 0);
  }

  const used = new Uint8Array(10);
  const coefArr = chars.map((x) => x[0]);
  const leadArr = chars.map((x) => x[1]);

  function dfs(idx, sum) {
    if (idx === m) return sum === 0;
    if (sum + maxPos[idx] < 0 || sum + maxNeg[idx] > 0) return false;
    const c = coefArr[idx];
    const start = leadArr[idx];
    for (let d = start; d <= 9; d++) {
      if (used[d]) continue;
      used[d] = 1;
      if (dfs(idx + 1, sum + c * d)) return true;
      used[d] = 0;
    }
    return false;
  }

  return dfs(0, 0);
};
