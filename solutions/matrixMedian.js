'use strict';
const fs = require('fs');
function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let sign = 1;
    if (pos < len && buf[pos] === 45) { sign = -1; pos++; }
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return v * sign;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const n = nextInt();
  const m = nextInt();
  const mat = Array.from({ length: n }, () => new Int32Array(m));
  let lo = 1e9, hi = -1e9;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      const v = nextInt();
      mat[i][j] = v;
      if (v < lo) lo = v;
      if (v > hi) hi = v;
    }
  }
  const need = ((n * m) >> 1) + 1;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    let cnt = 0;
    for (let i = 0; i < n; i++) {
      const row = mat[i];
      let l = 0, r = m;
      while (l < r) {
        const md = (l + r) >> 1;
        if (row[md] <= mid) l = md + 1;
        else r = md;
      }
      cnt += l;
    }
    if (cnt >= need) hi = mid;
    else lo = mid + 1;
  }
  console.log(lo);
}
solve();

