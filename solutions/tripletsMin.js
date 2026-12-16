'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let sign = 1;
    if (buf[pos] === 45) {
      sign = -1;
      pos++;
    }
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return sign * v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const q = nextInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    a.sort();
    const pref = new Float64Array(n - 2);
    let acc = 0;
    for (let i = 0; i < n - 2; i++) {
      const r = n - 1 - i;
      acc += (r * (r - 1)) / 2;
      pref[i] = acc;
    }
    for (let qi = 0; qi < q; qi++) {
      const k = nextInt();
      let lo = 0, hi = n - 3;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (pref[mid] >= k) hi = mid;
        else lo = mid + 1;
      }
      out.push(a[lo]);
    }
  }
  console.log(out.join('\n'));
}

solve();
