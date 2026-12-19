'use strict';
const fs = require('fs');
function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let sign = 1;
    if (pos < len && buf[pos] === 45) { sign = -1; pos++; }
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return v * sign;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = new Float64Array(n);
    const b = new Float64Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    for (let i = 0; i < n; i++) b[i] = nextInt();
    let sum = 0, bestMin = -1e18;
    for (let i = 0; i < n; i++) {
      if (a[i] >= b[i]) {
        sum += a[i];
        if (b[i] > bestMin) bestMin = b[i];
      } else {
        sum += b[i];
        if (a[i] > bestMin) bestMin = a[i];
      }
    }
    out.push(sum + bestMin);
  }
  console.log(out.join('\n'));
}
solve();

