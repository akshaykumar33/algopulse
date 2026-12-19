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
    const ops = [];
    for (let i = 1; i <= n; i++) {
      if (i > 1) ops.push(i + ' 1 ' + i);
      if (i + 1 < n) ops.push(i + ' ' + (i + 1) + ' ' + n);
    }
    out.push(ops.length);
    for (const o of ops) out.push(o);
  }
  console.log(out.join('\n'));
}
solve();

