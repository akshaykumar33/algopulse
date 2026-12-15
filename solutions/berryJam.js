'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) {
      v = v * 10 + (buf[pos++] - 48);
    }
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = new Int8Array(2 * n);
    for (let i = 0; i < 2 * n; i++) a[i] = nextInt() === 1 ? 1 : -1;
    const bestLeft = new Int32Array(2 * n + 1).fill(-1);
    let diff = 0;
    bestLeft[n] = n;
    for (let i = 0; i < n; i++) {
      diff += a[i];
      bestLeft[diff + n] = n - (i + 1);
    }
    let ans = 2 * n;
    let rDiff = 0;
    if (bestLeft[n] !== -1 && bestLeft[n] + n < ans) ans = bestLeft[n] + n;
    for (let j = 2 * n - 1; j >= n; j--) {
      rDiff += a[j];
      const need = n - rDiff;
      if (need >= 0 && need <= 2 * n && bestLeft[need] !== -1) {
        const cand = (j - n) + bestLeft[need];
        if (cand < ans) ans = cand;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
