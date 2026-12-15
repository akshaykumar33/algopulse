var isScramble = function(s1, s2) {
  const n = s1.length;
  if (s1 === s2) return true;

  const p1 = new Int32Array((n + 1) * 26);
  const p2 = new Int32Array((n + 1) * 26);
  for (let i = 0; i < n; i++) {
    const base = i * 26;
    const next = base + 26;
    for (let c = 0; c < 26; c++) {
      p1[next + c] = p1[base + c];
      p2[next + c] = p2[base + c];
    }
    p1[next + s1.charCodeAt(i) - 97]++;
    p2[next + s2.charCodeAt(i) - 97]++;
  }

  const sameFreq = (i1, i2, len) => {
    const a1 = i1 * 26;
    const b1 = (i1 + len) * 26;
    const a2 = i2 * 26;
    const b2 = (i2 + len) * 26;
    for (let c = 0; c < 26; c++) {
      if (p1[b1 + c] - p1[a1 + c] !== p2[b2 + c] - p2[a2 + c]) {
        return false;
      }
    }
    return true;
  };

  if (!sameFreq(0, 0, n)) return false;

  const stride1 = n + 1;
  const stride0 = n * stride1;
  const memo = new Int8Array(n * stride0).fill(-1);

  const dfs = (i1, i2, len) => {
    const key = i1 * stride0 + i2 * stride1 + len;
    if (memo[key] !== -1) return memo[key] === 1;

    let eq = true;
    for (let t = 0; t < len; t++) {
      if (s1.charCodeAt(i1 + t) !== s2.charCodeAt(i2 + t)) {
        eq = false;
        break;
      }
    }
    if (eq) {
      memo[key] = 1;
      return true;
    }

    if (!sameFreq(i1, i2, len)) {
      memo[key] = 0;
      return false;
    }

    for (let k = 1; k < len; k++) {
      if (dfs(i1, i2, k) && dfs(i1 + k, i2 + k, len - k)) {
        memo[key] = 1;
        return true;
      }
      if (dfs(i1, i2 + len - k, k) && dfs(i1 + k, i2, len - k)) {
        memo[key] = 1;
        return true;
      }
    }

    memo[key] = 0;
    return false;
  };

  return dfs(0, 0, n);
};
