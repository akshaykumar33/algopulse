var maxWeight = function(n, edges, k, t) {
  if (k === 0) return t > 0 ? 0 : -1;
  if (k >= n) return -1;
  const mask = (1n << BigInt(t)) - 1n;
  let dp = new Array(n).fill(1n);
  for (let step = 0; step < k; step++) {
    const ndp = new Array(n).fill(0n);
    for (let i = 0; i < edges.length; i++) {
      const u = edges[i][0];
      const v = edges[i][1];
      const w = edges[i][2];
      if (dp[u] !== 0n) {
        ndp[v] |= (dp[u] << BigInt(w)) & mask;
      }
    }
    dp = ndp;
  }
  let all = 0n;
  for (let u = 0; u < n; u++) all |= dp[u];
  if (all === 0n) return -1;
  return all.toString(2).length - 1;
};
