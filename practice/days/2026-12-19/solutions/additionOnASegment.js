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
    let cntPos = 0, sum = 0;
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      if (v > 0) cntPos++;
      sum += v;
    }
    out.push(Math.min(cntPos, sum - n + 1));
  }
  console.log(out.join('\n'));
}
solve();

