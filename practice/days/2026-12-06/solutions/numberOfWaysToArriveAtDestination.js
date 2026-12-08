var countPaths = function(n, roads) {
  const MOD = 1000000007;
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < roads.length; i++) {
    const [u, v, w] = roads[i];
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }
  const dist = new Float64Array(n).fill(Infinity);
  const ways = new Int32Array(n);
  const vis = new Uint8Array(n);
  dist[0] = 0;
  ways[0] = 1;
  for (let iter = 0; iter < n; iter++) {
    let u = -1;
    for (let i = 0; i < n; i++) {
      if (!vis[i] && (u === -1 || dist[i] < dist[u])) u = i;
    }
    if (u === -1 || dist[u] === Infinity) break;
    vis[u] = 1;
    const nb = adj[u];
    for (let i = 0; i < nb.length; i++) {
      const v = nb[i][0];
      const w = nb[i][1];
      const nd = dist[u] + w;
      if (nd < dist[v]) {
        dist[v] = nd;
        ways[v] = ways[u];
      } else if (nd === dist[v]) {
        ways[v] = (ways[v] + ways[u]) % MOD;
      }
    }
  }
  return ways[n - 1];
};
