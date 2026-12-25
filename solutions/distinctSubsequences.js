var numDistinct = function(s, t) {
  const n = s.length;
  const m = t.length;
  if (n < m) return 0;
  const dp = new Array(m + 1).fill(0);
  dp[0] = 1;
  for (let i = 0; i < n; i++) {
    const c = s[i];
    const limit = Math.min(i, m - 1);
    for (let j = limit; j >= 0; j--) {
      if (c === t[j]) dp[j + 1] += dp[j];
    }
  }
  return dp[m];
};

module.exports = numDistinct;
