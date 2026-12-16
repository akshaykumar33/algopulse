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
    const q = new Int32Array(n);
    const par = new Int32Array(n + 1);
    const dep = new Int32Array(n + 1);
    let qt = 0;
    q[qt++] = 1;
    for (let qh = 0; qh < qt; qh++) {
      const u = q[qh];
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (v !== par[u]) {
          par[v] = u;
          dep[v] = dep[u] + 1;
          q[qt++] = v;
        }
      }
    }
    const maxD = new Int32Array(dep);
    for (let i = n - 1; i >= 1; i--) {
      const u = q[i];
      const p = par[u];
      if (maxD[u] > maxD[p]) maxD[p] = maxD[u];
    }
    const diff = new Int32Array(n + 2);
    for (let u = 1; u <= n; u++) {
      diff[dep[u]]++;
      diff[maxD[u] + 1]--;
    }
    let cur = 0, best = 0;
    for (let d = 0; d <= n; d++) {
      cur += diff[d];
      if (cur > best) best = cur;
    }
    out.push(n - best);
  }
  console.log(out.join('\n'));
}

solve();
