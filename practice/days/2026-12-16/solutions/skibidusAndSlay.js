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
    const a = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) a[i] = nextInt();
    const head = new Int32Array(n + 1).fill(-1);
    const to = new Int32Array(2 * n);
    const nxt = new Int32Array(2 * n);
    let edge = 0;
    for (let i = 0; i < n - 1; i++) {
      const u = nextInt();
      const v = nextInt();
      to[edge] = v; nxt[edge] = head[u]; head[u] = edge++;
      to[edge] = u; nxt[edge] = head[v]; head[v] = edge++;
    }
    const ans = new Uint8Array(n + 1);
    const seen = new Int32Array(n + 1);
    for (let u = 1; u <= n; u++) {
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        const val = a[v];
        if (val === a[u] || seen[val] === u) ans[val] = 1;
        seen[val] = u;
      }
    }
    let s = '';
    for (let i = 1; i <= n; i++) s += ans[i];
    out.push(s);
  }
  console.log(out.join('\n'));
}

solve();
