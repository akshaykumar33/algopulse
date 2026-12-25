var minCut = function(s) {
  const n = s.length;
  const dp = new Int32Array(n);
  for (let i = 0; i < n; i++) dp[i] = i;
  for (let center = 0; center < n; center++) {
    for (let l = center, r = center; l >= 0 && r < n && s[l] === s[r]; l--, r++) {
      const val = l === 0 ? 0 : dp[l - 1] + 1;
      if (val < dp[r]) dp[r] = val;
    }
    for (let l = center, r = center + 1; l >= 0 && r < n && s[l] === s[r]; l--, r++) {
      const val = l === 0 ? 0 : dp[l - 1] + 1;
      if (val < dp[r]) dp[r] = val;
    }
  }
  return dp[n - 1];
};

module.exports = minCut;
