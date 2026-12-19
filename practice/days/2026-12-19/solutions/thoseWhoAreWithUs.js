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
    const n = nextInt(), m = nextInt();
    const grid = new Int32Array(n * m);
    let mx = -1;
    for (let i = 0; i < n * m; i++) {
      const v = nextInt();
      grid[i] = v;
      if (v > mx) mx = v;
    }
    const rCnt = new Int32Array(n);
    const cCnt = new Int32Array(m);
    let tot = 0;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < m; c++) {
        if (grid[r * m + c] === mx) {
          rCnt[r]++;
          cCnt[c]++;
          tot++;
        }
      }
    }
    let ok = false;
    for (let r = 0; r < n && !ok; r++) {
      for (let c = 0; c < m; c++) {
        const cov = rCnt[r] + cCnt[c] - (grid[r * m + c] === mx ? 1 : 0);
        if (cov === tot) { ok = true; break; }
      }
    }
    out.push(ok ? mx - 1 : mx);
  }
  console.log(out.join('\n'));
}
solve();

