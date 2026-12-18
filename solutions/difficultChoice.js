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
    const n = nextInt();
    const adj = Array.from({ length: n + 1 }, () => []);
    for (let i = 0; i < n - 1; i++) {
      const u = nextInt(), v = nextInt();
      adj[u].push(v);
      adj[v].push(u);
    }
    const age = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) age[i] = nextInt();
    const depth = new Int32Array(n + 1);
    const parent = new Int32Array(n + 1);
    const q = [1];
    let head = 0;
    while (head < q.length) {
      const u = q[head++];
      for (const v of adj[u]) {
        if (v !== parent[u]) {
          parent[v] = u;
          depth[v] = depth[u] ^ 1;
          q.push(v);
        }
      }
    }
    let c0 = 0, c1 = 0;
    for (let i = 1; i <= n; i++) {
      let x = age[i], pop = 0;
      while (x > 0) { pop ^= x & 1; x >>= 1; }
      if ((depth[i] ^ pop) === 0) c0++;
      else c1++;
    }
    out.push(c0 * c1);
  }
  console.log(out.join('\n'));
}
solve();

