'use strict';
const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  const n = +s[ptr++];
  const m = +s[ptr++];
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < m; i++) {
    const u = +s[ptr++];
    const v = +s[ptr++];
    adj[u].push(v);
    adj[v].push(u);
  }

  const vis = new Uint8Array(n + 1);
  const c1 = [];
  const c2 = [];
  const c3 = [];

  for (let i = 1; i <= n; i++) {
    if (vis[i]) continue;
    const comp = [i];
    vis[i] = 1;
    let head = 0;
    while (head < comp.length) {
      const u = comp[head++];
      for (const v of adj[u]) {
        if (!vis[v]) {
          vis[v] = 1;
          comp.push(v);
        }
      }
    }
    if (comp.length > 3) {
      console.log(-1);
      return;
    }
    if (comp.length === 3) c3.push(comp);
    else if (comp.length === 2) c2.push(comp);
    else c1.push(comp[0]);
  }

  if (c2.length > c1.length) {
    console.log(-1);
    return;
  }

  const out = [];
  for (const g of c3) out.push(g[0] + ' ' + g[1] + ' ' + g[2]);
  let idx = 0;
  for (const g of c2) out.push(g[0] + ' ' + g[1] + ' ' + c1[idx++]);
  while (idx < c1.length) {
    out.push(c1[idx] + ' ' + c1[idx + 1] + ' ' + c1[idx + 2]);
    idx += 3;
  }
  console.log(out.join('\n'));
}

solve();
