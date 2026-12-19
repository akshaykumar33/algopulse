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
    if (n <= 3) {
      out.push('-1');
      continue;
    }
    const res = [];
    let start = 0;
    const rem = n % 4;
    if (rem === 1) {
      res.push(4, 5, 1, 2, 3);
      start = 5;
    } else if (rem === 2) {
      res.push(4, 5, 6, 1, 2, 3);
      start = 6;
    } else if (rem === 3) {
      res.push(6, 4, 1, 2, 7, 3, 5);
      start = 7;
    }
    for (let i = start; i < n; i += 4) {
      res.push(i + 3, i + 4, i + 1, i + 2);
    }
    out.push(res.join(' '));
  }
  console.log(out.join('\n'));
}
solve();

