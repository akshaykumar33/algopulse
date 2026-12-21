'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function readInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c < 48 || c > 57) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

const out = [];
const T = readInt();
for (let tc = 0; tc < T; tc++) {
  const n = readInt();
  const head = new Int32Array(n + 1).fill(-1);
  const to = new Int32Array(n - 1);
  const next = new Int32Array(n - 1);
  const indeg = new Int32Array(n + 1);
  for (let i = 0; i < n - 1; i++) {
    const u = readInt();
    const v = readInt();
    const x = readInt();
    const y = readInt();
    const a = x >= y ? v : u;
    const b = x >= y ? u : v;
    to[i] = b;
    next[i] = head[a];
    head[a] = i;
    indeg[b]++;
  }
  const q = new Int32Array(n);
  let qh = 0;
  let qt = 0;
  for (let i = 1; i <= n; i++) {
    if (indeg[i] === 0) q[qt++] = i;
  }
  const p = new Int32Array(n + 1);
  let val = 1;
  while (qh < qt) {
    const u = q[qh++];
    p[u] = val++;
    for (let e = head[u]; e !== -1; e = next[e]) {
      const v = to[e];
      indeg[v]--;
      if (indeg[v] === 0) q[qt++] = v;
    }
  }
  const res = new Int32Array(n);
  for (let i = 0; i < n; i++) res[i] = p[i + 1];
  out.push(res.join(' '));
}
process.stdout.write(out.join('\n') + '\n');
