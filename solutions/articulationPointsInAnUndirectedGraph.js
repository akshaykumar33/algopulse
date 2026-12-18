'use strict';
const fs = require('fs');
function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const V = nextInt();
    const E = nextInt();
    const adj = Array.from({ length: V }, () => []);
    for (let i = 0; i < E; i++) {
      const u = nextInt(), v = nextInt();
      if (u !== v) {
        adj[u].push(v);
        adj[v].push(u);
      }
    }
    const tin = new Int32Array(V).fill(-1);
    const low = new Int32Array(V);
    const isAp = new Uint8Array(V);
    let timer = 0;
    for (let root = 0; root < V; root++) {
      if (tin[root] !== -1) continue;
      const st = [[root, -1, 0, 0]];
      tin[root] = low[root] = timer++;
      while (st.length > 0) {
        const top = st[st.length - 1];
        const u = top[0], p = top[1];
        if (top[2] < adj[u].length) {
          const v = adj[u][top[2]++];
          if (v === p) continue;
          if (tin[v] !== -1) {
            if (tin[v] < low[u]) low[u] = tin[v];
          } else {
            top[3]++;
            tin[v] = low[v] = timer++;
            st.push([v, u, 0, 0]);
          }
        } else {
          st.pop();
          if (p !== -1) {
            if (low[u] < low[p]) low[p] = low[u];
            if (low[u] >= tin[p] && st.length > 0 && st[st.length - 1][1] !== -1) {
              isAp[p] = 1;
            }
          } else {
            if (top[3] > 1) isAp[u] = 1;
          }
        }
      }
    }
    const res = [];
    for (let i = 0; i < V; i++) if (isAp[i]) res.push(i);
    out.push(res.length ? res.join(' ') : '-1');
  }
  console.log(out.join('\n'));
}
solve();

