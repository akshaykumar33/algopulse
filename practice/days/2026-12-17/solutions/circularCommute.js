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
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const k = nextInt();
    const p = new Int32Array(n);
    for (let i = 0; i < n; i++) p[i] = nextInt();
    const c = new Int32Array(n);
    let ok = true;
    for (let i = 0; i < n; i++) {
      const prev = p[(i - 1 + n) % n];
      c[i] = k - (p[i] - prev);
      if (c[i] < 1) {
        ok = false;
        break;
      }
    }
    out.push(ok ? c.join(' ') : '-1');
  }
  console.log(out.join('\n'));
}
solve();
