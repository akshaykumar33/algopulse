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
    const a = nextInt();
    const b = nextInt();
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
    const dist = new Int32Array(n + 1).fill(-1);
    let qt = 0;
    q[qt++] = a;
    dist[a] = 0;
    for (let qh = 0; qh < qt; qh++) {
      const u = q[qh];
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (dist[v] === -1) {
          dist[v] = dist[u] + 1;
          par[v] = u;
          q[qt++] = v;
        }
      }
    }
    const dAB = dist[b];
    const up = Math.ceil(dAB / 2);
    let m = b;
    for (let i = 0; i < up; i++) m = par[m];
    dist.fill(-1);
    qt = 0;
    q[qt++] = m;
    dist[m] = 0;
    let maxD = 0;
    for (let qh = 0; qh < qt; qh++) {
      const u = q[qh];
      if (dist[u] > maxD) maxD = dist[u];
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (dist[v] === -1) {
          dist[v] = dist[u] + 1;
          q[qt++] = v;
        }
      }
    }
    out.push(up + 2 * (n - 1) - maxD);
  }
  console.log(out.join('\n'));
}

solve();
