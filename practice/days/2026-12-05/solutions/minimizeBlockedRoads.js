const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const k = parseInt(toks[ptr++], 10);
    const adj = Array.from({ length: n + 1 }, () => []);
    for (let i = 0; i < n - 1; i++) {
      const u = parseInt(toks[ptr++], 10);
      const v = parseInt(toks[ptr++], 10);
      const w = parseInt(toks[ptr++], 10);
      adj[u].push([v, w]);
      adj[v].push([u, w]);
    }
    const parent = new Int32Array(n + 1);
    const parW = new Uint8Array(n + 1);
    const order = new Int32Array(n);
    const stk = [1];
    parent[1] = -1;
    let ordLen = 0;
    while (stk.length > 0) {
      const u = stk.pop();
      order[ordLen++] = u;
      const nb = adj[u];
      for (let i = 0; i < nb.length; i++) {
        const v = nb[i][0];
        if (v !== parent[u]) {
          parent[v] = u;
          parW[v] = nb[i][1];
          stk.push(v);
        }
      }
    }
    const sz = new Int32Array(n + 1).fill(1);
    for (let i = ordLen - 1; i >= 1; i--) {
      const u = order[i];
      sz[parent[u]] += sz[u];
    }
    const blocked = new Uint8Array(n + 1);
    const saved = [];
    for (let i = 1; i < ordLen; i++) {
      const u = order[i];
      if (blocked[parent[u]]) {
        blocked[u] = 1;
      } else if (parW[u] === 1) {
        blocked[u] = 1;
        saved.push(sz[u]);
      }
    }
    saved.sort((a, b) => b - a);
    let inf = n;
    let ans = 0;
    while (inf > k && ans < saved.length) {
      inf -= saved[ans++];
    }
    out.push(inf <= k ? ans : -1);
  }
  console.log(out.join('\n'));
}

solve();
