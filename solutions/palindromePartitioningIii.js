var palindromePartition = function(s, k) {
  const n = s.length;
  const cost = Array.from({ length: n }, () => new Int32Array(n));
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i + len - 1 < n; i++) {
      const j = i + len - 1;
      cost[i][j] = cost[i + 1][j - 1] + (s[i] !== s[j] ? 1 : 0);
    }
  }
  const INF = 1e9;
  let prev = new Int32Array(n + 1).fill(INF);
  prev[0] = 0;
  for (let i = 1; i <= n; i++) {
    prev[i] = cost[0][i - 1];
  }
  for (let p = 2; p <= k; p++) {
    const cur = new Int32Array(n + 1).fill(INF);
    for (let i = p; i <= n; i++) {
      let best = INF;
      for (let j = p - 1; j < i; j++) {
        const val = prev[j] + cost[j][i - 1];
        if (val < best) best = val;
      }
      cur[i] = best;
    }
    prev = cur;
  }
  return prev[n];
};
