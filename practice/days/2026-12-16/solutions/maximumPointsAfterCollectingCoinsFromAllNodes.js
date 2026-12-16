var maximumPoints = function(edges, coins, k) {
  const n = coins.length;
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const [u, v] = edges[i];
    adj[u].push(v);
    adj[v].push(u);
  }
  const order = [];
  const par = new Int32Array(n).fill(-1);
  const st = [0];
  while (st.length > 0) {
    const u = st.pop();
    order.push(u);
    for (let i = 0; i < adj[u].length; i++) {
      const v = adj[u][i];
      if (v !== par[u]) {
        par[v] = u;
        st.push(v);
      }
    }
  }
  const H = 14;
  const dp = Array.from({ length: n }, () => new Int32Array(H + 1));
  for (let idx = n - 1; idx >= 0; idx--) {
    const u = order[idx];
    for (let h = 0; h <= H; h++) {
      const c = coins[u] >> h;
      let opt1 = c - k;
      let opt2 = c >> 1;
      for (let i = 0; i < adj[u].length; i++) {
        const v = adj[u][i];
        if (v === par[u]) continue;
        opt1 += dp[v][h];
        opt2 += dp[v][h + 1 <= H ? h + 1 : H];
      }
      dp[u][h] = opt1 > opt2 ? opt1 : opt2;
    }
  }
  return dp[0][0];
};
