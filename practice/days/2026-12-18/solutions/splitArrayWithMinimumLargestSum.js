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
  const a = new Float64Array(n);
  let lo = 0, hi = 0;
  for (let i = 0; i < n; i++) {
    a[i] = nextInt();
    if (a[i] > lo) lo = a[i];
    hi += a[i];
  }
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    let parts = 1, cur = 0;
    for (let i = 0; i < n; i++) {
      if (cur + a[i] > mid) {
        parts++;
        cur = a[i];
      } else {
        cur += a[i];
      }
    }
    if (parts <= k) hi = mid;
    else lo = mid + 1;
  }
  console.log(lo);
}
solve();

