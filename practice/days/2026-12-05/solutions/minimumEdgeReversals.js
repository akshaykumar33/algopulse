const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const m = parseInt(toks[ptr++], 10);
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < m; i++) {
    const u = parseInt(toks[ptr++], 10);
    const v = parseInt(toks[ptr++], 10);
    adj[u].push(v, 0);
    adj[v].push(u, 1);
  }
  const dist = new Int32Array(n + 1).fill(1e9);
  const cap = 2 * m + 10;
  const dq = new Int32Array(cap);
  let head = m + 5;
  let tail = m + 5;
  dist[1] = 0;
  dq[tail++] = 1;
  while (head < tail) {
    const u = dq[head++];
    const d = dist[u];
    const nb = adj[u];
    for (let i = 0; i < nb.length; i += 2) {
      const v = nb[i];
      const w = nb[i + 1];
      if (d + w < dist[v]) {
        dist[v] = d + w;
        if (w === 0) dq[--head] = v;
        else dq[tail++] = v;
      }
    }
  }
  console.log(dist[n] >= 1e9 ? -1 : dist[n]);
}

solve();
