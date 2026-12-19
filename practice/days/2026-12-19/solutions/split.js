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
    const freq = new Map();
    for (let i = 0; i < 2 * n; i++) {
      const v = nextInt();
      freq.set(v, (freq.get(v) || 0) + 1);
    }
    let odd = 0, even = 0;
    for (const c of freq.values()) {
      if (c & 1) odd++;
      else even++;
    }
    let ans = odd + 2 * even;
    if (odd === 0 && (even & 1) !== (n & 1)) ans -= 2;
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();

