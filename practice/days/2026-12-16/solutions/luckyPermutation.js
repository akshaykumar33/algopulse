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
    const p = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) p[i] = nextInt();
    const comp = new Int32Array(n + 1);
    let cid = 0;
    for (let i = 1; i <= n; i++) {
      if (comp[i] !== 0) continue;
      cid++;
      let cur = i;
      while (comp[cur] === 0) {
        comp[cur] = cid;
        cur = p[cur];
      }
    }
    let hasAdj = false;
    for (let i = 1; i < n; i++) {
      if (comp[i] === comp[i + 1]) {
        hasAdj = true;
        break;
      }
    }
    const base = n - cid;
    out.push(hasAdj ? base - 1 : base + 1);
  }
  console.log(out.join('\n'));
}

solve();
