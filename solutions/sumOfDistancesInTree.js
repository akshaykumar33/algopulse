var sumOfDistancesInTree = function(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0];
    const v = edges[i][1];
    adj[u].push(v);
    adj[v].push(u);
  }

  const parent = new Int32Array(n).fill(-1);
  const order = new Int32Array(n);
  let tail = 0;
  order[tail++] = 0;
  parent[0] = -2;

  for (let head = 0; head < n; head++) {
    const u = order[head];
    const nbrs = adj[u];
    for (let i = 0; i < nbrs.length; i++) {
      const v = nbrs[i];
      if (parent[v] === -1) {
        parent[v] = u;
        order[tail++] = v;
      }
    }
  }

  const count = new Int32Array(n).fill(1);
  const ans = new Array(n).fill(0);

  for (let i = n - 1; i >= 1; i--) {
    const u = order[i];
    const p = parent[u];
    count[p] += count[u];
    ans[p] += ans[u] + count[u];
  }

  for (let i = 1; i < n; i++) {
    const u = order[i];
    const p = parent[u];
    ans[u] = ans[p] - count[u] + (n - count[u]);
  }

  return ans;
};
