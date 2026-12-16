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
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = nextInt();
  let ans = 0;
  for (let b = 29; b >= 0; b--) {
    const cand = ans | (1 << b);
    let cnt = 0;
    for (let i = 0; i < n; i++) {
      if ((a[i] & cand) === cand) {
        cnt++;
        if (cnt >= 2) break;
      }
    }
    if (cnt >= 2) ans = cand;
  }
  console.log(ans);
}

solve();
