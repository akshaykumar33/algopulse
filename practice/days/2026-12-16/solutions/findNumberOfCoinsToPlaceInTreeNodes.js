var placedCoins = function(edges, cost) {
  const n = cost.length;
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
  const pos = Array.from({ length: n }, () => []);
  const neg = Array.from({ length: n }, () => []);
  const sz = new Int32Array(n).fill(1);
  const ans = new Array(n).fill(1);
  for (let idx = n - 1; idx >= 0; idx--) {
    const u = order[idx];
    pos[u].push(cost[u]);
    neg[u].push(cost[u]);
    for (let i = 0; i < adj[u].length; i++) {
      const v = adj[u][i];
      if (v === par[u]) continue;
      sz[u] += sz[v];
      for (let j = 0; j < pos[v].length; j++) pos[u].push(pos[v][j]);
      for (let j = 0; j < neg[v].length; j++) neg[u].push(neg[v][j]);
    }
    pos[u].sort((a, b) => b - a);
    if (pos[u].length > 3) pos[u].length = 3;
    neg[u].sort((a, b) => a - b);
    if (neg[u].length > 2) neg[u].length = 2;
    if (sz[u] < 3) {
      ans[u] = 1;
    } else {
      const p = pos[u];
      const g = neg[u];
      let best = p[0] * p[1] * p[2];
      const cand = g[0] * g[1] * p[0];
      if (cand > best) best = cand;
      ans[u] = best > 0 ? best : 0;
    }
  }
  return ans;
};
