var criticalConnections = function(n, connections) {
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < connections.length; i++) {
    const u = connections[i][0];
    const v = connections[i][1];
    adj[u].push(v);
    adj[v].push(u);
  }
  const tin = new Int32Array(n).fill(-1);
  const low = new Int32Array(n);
  const parent = new Int32Array(n).fill(-1);
  const edgeIdx = new Int32Array(n);
  const res = [];
  let timer = 0;
  for (let root = 0; root < n; root++) {
    if (tin[root] !== -1) continue;
    tin[root] = low[root] = timer++;
    const stack = [root];
    while (stack.length > 0) {
      const u = stack[stack.length - 1];
      const idx = edgeIdx[u];
      const neighbors = adj[u];
      if (idx < neighbors.length) {
        edgeIdx[u] = idx + 1;
        const v = neighbors[idx];
        if (v === parent[u]) continue;
        if (tin[v] === -1) {
          parent[v] = u;
          tin[v] = low[v] = timer++;
          stack.push(v);
        } else {
          if (tin[v] < low[u]) low[u] = tin[v];
        }
      } else {
        stack.pop();
        const p = parent[u];
        if (p !== -1) {
          if (low[u] < low[p]) low[p] = low[u];
          if (low[u] > tin[p]) res.push([p, u]);
        }
      }
    }
  }
  return res;
};
