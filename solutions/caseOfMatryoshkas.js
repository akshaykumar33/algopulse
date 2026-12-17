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
  const n = nextInt();
  const k = nextInt();
  let keep = 1;
  for (let i = 0; i < k; i++) {
    const m = nextInt();
    let first = nextInt();
    if (first === 1) {
      let cur = 1;
      for (let j = 1; j < m; j++) {
        const v = nextInt();
        if (v === cur + 1) { cur++; keep++; }
      }
    } else {
      for (let j = 1; j < m; j++) nextInt();
    }
  }
  console.log(2 * (n - keep) - (k - 1));
}
solve();
