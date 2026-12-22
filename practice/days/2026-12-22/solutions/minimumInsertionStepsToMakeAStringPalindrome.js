var minInsertions = function(s) {
  const n = s.length;
  const dp = new Int32Array(n);
  for (let i = n - 1; i >= 0; i--) {
    let prev = 0;
    dp[i] = 1;
    const ci = s.charCodeAt(i);
    for (let j = i + 1; j < n; j++) {
      const tmp = dp[j];
      if (ci === s.charCodeAt(j)) {
        dp[j] = prev + 2;
      } else {
        dp[j] = dp[j] > dp[j - 1] ? dp[j] : dp[j - 1];
      }
      prev = tmp;
    }
  }
  return n - dp[n - 1];
};
