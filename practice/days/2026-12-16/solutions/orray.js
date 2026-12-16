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
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    const used = new Uint8Array(n);
    const res = [];
    let cur = 0;
    for (let step = 0; step < 31 && step < n; step++) {
      let best = cur;
      let idx = -1;
      for (let i = 0; i < n; i++) {
        if (!used[i] && (cur | a[i]) > best) {
          best = cur | a[i];
          idx = i;
        }
      }
      if (idx === -1) break;
      used[idx] = 1;
      cur = best;
      res.push(a[idx]);
    }
    for (let i = 0; i < n; i++) {
      if (!used[i]) res.push(a[i]);
    }
    out.push(res.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
