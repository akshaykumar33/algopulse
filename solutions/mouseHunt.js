'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) {
      v = v * 10 + (buf[pos++] - 48);
    }
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const n = nextInt();
  const c = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) c[i] = nextInt();
  const a = new Int32Array(n + 1);
  const deg = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) {
    const to = nextInt();
    a[i] = to;
    deg[to]++;
  }
  const q = new Int32Array(n);
  let qh = 0, qt = 0;
  for (let i = 1; i <= n; i++) {
    if (deg[i] === 0) q[qt++] = i;
  }
  while (qh < qt) {
    const u = q[qh++];
    const v = a[u];
    deg[v]--;
    if (deg[v] === 0) q[qt++] = v;
  }
  const vis = new Uint8Array(n + 1);
  let ans = 0;
  for (let i = 1; i <= n; i++) {
    if (deg[i] > 0 && !vis[i]) {
      let cur = i;
      let mn = c[i];
      while (!vis[cur]) {
        vis[cur] = 1;
        if (c[cur] < mn) mn = c[cur];
        cur = a[cur];
      }
      ans += mn;
    }
  }
  console.log(ans);
}

solve();
