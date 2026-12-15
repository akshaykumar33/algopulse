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
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const r = new Int32Array(n + 1);
    const deg = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      const to = nextInt();
      r[i] = to;
      deg[to]++;
    }
    const q = new Int32Array(n);
    const dist = new Int32Array(n + 1);
    let qt = 0;
    for (let i = 1; i <= n; i++) {
      if (deg[i] === 0) {
        q[qt++] = i;
        dist[i] = 1;
      }
    }
    let maxD = 0;
    for (let qh = 0; qh < qt; qh++) {
      const u = q[qh];
      if (dist[u] > maxD) maxD = dist[u];
      const v = r[u];
      if (dist[u] + 1 > dist[v]) dist[v] = dist[u] + 1;
      deg[v]--;
      if (deg[v] === 0) q[qt++] = v;
    }
    out.push(maxD + 2);
  }
  console.log(out.join('\n'));
}

solve();
