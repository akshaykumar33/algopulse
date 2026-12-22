var countPalindromicSubsequences = function(s) {
  const MOD = 1000000007;
  const n = s.length;
  const dp = new Int32Array(n * n);
  for (let i = 0; i < n; i++) dp[i * n + i] = 1;
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i <= n - len; i++) {
      const j = i + len - 1;
      const idx = i * n + j;
      let val = 0;
      if (s[i] !== s[j]) {
        val = dp[(i + 1) * n + j] + dp[i * n + (j - 1)];
        if (val >= MOD) val -= MOD;
        val -= dp[(i + 1) * n + (j - 1)];
        if (val < 0) val += MOD;
      } else {
        let l = i + 1;
        let r = j - 1;
        const ch = s[i];
        while (l <= r && s[l] !== ch) l++;
        while (l <= r && s[r] !== ch) r--;
        const inner = dp[(i + 1) * n + (j - 1)];
        if (l > r) {
          val = (inner * 2 + 2) % MOD;
        } else if (l === r) {
          val = (inner * 2 + 1) % MOD;
        } else {
          val = (inner * 2) % MOD;
          val -= dp[(l + 1) * n + (r - 1)];
          if (val < 0) val += MOD;
        }
      }
      dp[idx] = val;
    }
  }
  return dp[n - 1];
};
