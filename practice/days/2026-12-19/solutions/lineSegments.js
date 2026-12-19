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
    const px = nextInt(), py = nextInt(), qx = nextInt(), qy = nextInt();
    const d = Math.hypot(px - qx, py - qy);
    let sum = d, mx = d;
    for (let i = 0; i < n; i++) {
      const a = nextInt();
      sum += a;
      if (a > mx) mx = a;
    }
    out.push(mx <= sum - mx + 1e-9 ? 'Yes' : 'No');
  }
  console.log(out.join('\n'));
}
solve();

