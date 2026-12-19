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
    const cnt = new Int32Array(n + 3);
    for (let i = 0; i < n; i++) cnt[nextInt()]++;
    let ok = true;
    for (let i = 1; i <= n; i++) {
      if (cnt[i] === 1) { ok = false; break; }
      if (cnt[i] >= 2) cnt[i + 1] += cnt[i] - 2;
    }
    if (cnt[n + 1] & 1) ok = false;
    out.push(ok ? 'Yes' : 'No');
  }
  console.log(out.join('\n'));
}
solve();

