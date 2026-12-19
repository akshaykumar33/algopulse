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
    const n = nextInt(), k = nextInt();
    let ev = 0;
    for (let i = 0; i < n; i++) if ((nextInt() & 1) === 0) ev++;
    if (k === 0) out.push(ev < n ? 'YES' : 'NO');
    else out.push(ev >= k ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}
solve();

