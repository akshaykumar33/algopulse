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
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const k = nextInt();
    const a = new Int32Array(n + 1);
    let total = 0;
    for (let i = 1; i <= n; i++) { a[i] = nextInt(); total ^= a[i]; }
    const head = new Int32Array(n + 1).fill(-1);
    const to = new Int32Array(2 * n);
    const nxt = new Int32Array(2 * n);
    let edge = 0;
    for (let i = 0; i < n - 1; i++) {
      const u = nextInt(), v = nextInt();
      to[edge] = v; nxt[edge] = head[u]; head[u] = edge++;
      to[edge] = u; nxt[edge] = head[v]; head[v] = edge++;
    }
    if (total === 0) { out.push('YES'); continue; }
    if (k === 2) { out.push('NO'); continue; }
    const q = new Int32Array(n);
    const par = new Int32Array(n + 1);
    let qt = 0;
    q[qt++] = 1;
    for (let qh = 0; qh < qt; qh++) {
      const u = q[qh];
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (v !== par[u]) { par[v] = u; q[qt++] = v; }
      }
    }
    const sub = new Int32Array(a);
    let cnt = 0;
    for (let i = n - 1; i >= 1; i--) {
      const u = q[i];
      if (sub[u] === total) {
        cnt++;
      } else {
        sub[par[u]] ^= sub[u];
      }
    }
    out.push(cnt >= 2 ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}
solve();
