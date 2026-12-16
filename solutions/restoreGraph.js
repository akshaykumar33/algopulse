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
  const n = nextInt();
  const k = nextInt();
  const groups = Array.from({ length: n }, () => []);
  let maxD = 0;
  for (let i = 1; i <= n; i++) {
    const d = nextInt();
    groups[d].push(i);
    if (d > maxD) maxD = d;
  }
  if (groups[0].length !== 1) {
    console.log(-1);
    return;
  }
  const deg = new Int32Array(n + 1);
  const edges = [];
  for (let d = 1; d <= maxD; d++) {
    const prev = groups[d - 1];
    const cur = groups[d];
    if (cur.length === 0) continue;
    if (prev.length === 0) { console.log(-1); return; }
    let pi = 0;
    for (let i = 0; i < cur.length; i++) {
      while (pi < prev.length && deg[prev[pi]] >= k) pi++;
      if (pi === prev.length) { console.log(-1); return; }
      const u = prev[pi];
      const v = cur[i];
      deg[u]++;
      deg[v]++;
      edges.push(u + ' ' + v);
    }
  }
  console.log(edges.length + '\n' + edges.join('\n'));
}

solve();
