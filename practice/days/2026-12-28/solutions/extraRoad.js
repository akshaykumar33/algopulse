'use strict';
const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let p = 0;
const len = data.length;
const readInt = () => {
  while (p < len && data.charCodeAt(p) <= 32) p++;
  let res = 0;
  while (p < len && data.charCodeAt(p) > 32) {
    res = res * 10 + (data.charCodeAt(p++) - 48);
  }
  return res;
};
const out = [];
function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const head = new Int32Array(n + 1).fill(-1);
    const to = new Int32Array((n - 1) * 2);
    const nxt = new Int32Array((n - 1) * 2);
    let e = 0;
    for (let i = 0; i < n - 1; i++) {
      const u = readInt();
      const v = readInt();
      to[e] = v; nxt[e] = head[u]; head[u] = e++;
      to[e] = u; nxt[e] = head[v]; head[v] = e++;
    }
    const par = new Int32Array(n + 1);
    const order = new Int32Array(n);
    let tail = 0;
    order[tail++] = 1;
    par[1] = -1;
    for (let i = 0; i < n; i++) {
      const u = order[i];
      for (let edge = head[u]; edge !== -1; edge = nxt[edge]) {
        const v = to[edge];
        if (v !== par[u]) {
          par[v] = u;
          order[tail++] = v;
        }
      }
    }
    const sz = new Int32Array(n + 1);
    const m1 = new Int32Array(n + 1);
    const m2 = new Int32Array(n + 1);
    const m3 = new Int32Array(n + 1);
    for (let i = n - 1; i >= 0; i--) {
      const u = order[i];
      sz[u] += 1;
      const pr = par[u];
      if (pr !== -1) {
        const s = sz[u];
        sz[pr] += s;
        if (s >= m1[pr]) {
          m3[pr] = m2[pr];
          m2[pr] = m1[pr];
          m1[pr] = s;
        } else if (s >= m2[pr]) {
          m3[pr] = m2[pr];
          m2[pr] = s;
        } else if (s > m3[pr]) {
          m3[pr] = s;
        }
      }
    }
    let bad = m3[1];
    for (let u = 2; u <= n; u++) {
      if (m2[u] > bad) bad = m2[u];
    }
    out.push(n - bad);
  }
}
solve();
console.log(out.join('\n'));
