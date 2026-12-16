var minTrioDegree = function(n, edges) {
  const adj = new Uint8Array(n * n);
  const deg = new Int32Array(n);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0] - 1;
    const v = edges[i][1] - 1;
    adj[u * n + v] = 1;
    adj[v * n + u] = 1;
    deg[u]++;
    deg[v]++;
  }
  let ans = 1e9;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (!adj[i * n + j]) continue;
      for (let k = j + 1; k < n; k++) {
        if (adj[i * n + k] && adj[j * n + k]) {
          const d = deg[i] + deg[j] + deg[k] - 6;
          if (d < ans) ans = d;
        }
      }
    }
  }
  return ans >= 1e9 ? -1 : ans;
};
