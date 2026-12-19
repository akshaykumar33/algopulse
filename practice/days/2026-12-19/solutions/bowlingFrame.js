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
    const s = nextInt() + nextInt();
    let k = Math.floor((-1 + Math.sqrt(1 + 8 * s)) / 2);
    while ((k + 1) * (k + 2) / 2 <= s) k++;
    while (k * (k + 1) / 2 > s) k--;
    out.push(k);
  }
  console.log(out.join('\n'));
}
solve();

