var maxRemovals = function(source, pattern, targetIndices) {
  const n = source.length;
  const m = pattern.length;
  const isTarget = new Uint8Array(n);
  for (let i = 0; i < targetIndices.length; i++) isTarget[targetIndices[i]] = 1;
  const dp = new Int32Array(m + 1).fill(1e9);
  dp[0] = 0;
  for (let i = 0; i < n; i++) {
    const c = isTarget[i];
    const ch = source[i];
    const limit = i + 1 < m ? i + 1 : m;
    for (let j = limit; j >= 1; j--) {
      if (ch === pattern[j - 1] && dp[j - 1] + c < dp[j]) {
        dp[j] = dp[j - 1] + c;
      }
    }
  }
  return targetIndices.length - dp[m];
};
