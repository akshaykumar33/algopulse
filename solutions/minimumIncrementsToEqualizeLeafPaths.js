var minIncrease = function(n, edges, cost) {
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0], v = edges[i][1];
    adj[u].push(v);
    adj[v].push(u);
  }
  const parent = new Int32Array(n).fill(-1);
  const order = new Int32Array(n);
  let head = 0, tail = 0;
  order[tail++] = 0;
  while (head < tail) {
    const u = order[head++];
    const nb = adj[u];
    for (let i = 0; i < nb.length; i++) {
      const v = nb[i];
      if (v !== parent[u]) {
        parent[v] = u;
        order[tail++] = v;
      }
    }
  }
  const sub = new Float64Array(n);
  let ans = 0;
  for (let idx = n - 1; idx >= 0; idx--) {
    const u = order[idx];
    const nb = adj[u];
    let mx = 0, hasChild = false;
    for (let i = 0; i < nb.length; i++) {
      const v = nb[i];
      if (v === parent[u]) continue;
      hasChild = true;
      if (sub[v] > mx) mx = sub[v];
    }
    if (hasChild) {
      for (let i = 0; i < nb.length; i++) {
        const v = nb[i];
        if (v !== parent[u] && sub[v] < mx) ans++;
      }
    }
    sub[u] = cost[u] + mx;
  }
  return ans;
};
var solve = minIncrease;
if (require.main === module) {
  const fs = require('fs');
  const raw = fs.readFileSync(0, 'utf-8').trim();
  if (raw) {
    const lines = raw.split(/\r?\n/).filter(Boolean);
    const parsed = lines.map(l => JSON.parse(l));
    const res = solve(...parsed);
    console.log(JSON.stringify(res));
  }
}
module.exports = minIncrease;
