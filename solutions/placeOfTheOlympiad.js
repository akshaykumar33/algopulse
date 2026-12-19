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
    const n = nextInt(), m = nextInt(), k = nextInt();
    const needPerRow = Math.ceil(k / n);
    let lo = 1, hi = m;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      const cap = Math.floor(m / (mid + 1)) * mid + (m % (mid + 1));
      if (cap >= needPerRow) hi = mid;
      else lo = mid + 1;
    }
    out.push(lo);
  }
  console.log(out.join('\n'));
}
solve();

