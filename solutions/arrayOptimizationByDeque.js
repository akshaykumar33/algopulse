'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let sign = 1;
    if (buf[pos] === 45) { sign = -1; pos++; }
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return sign * v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = new Int32Array(n);
    const sorted = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      a[i] = nextInt();
      sorted[i] = a[i];
    }
    sorted.sort();
    const vals = [];
    for (let i = 0; i < n; i++) {
      if (i === 0 || sorted[i] !== sorted[i - 1]) vals.push(sorted[i]);
    }
    const m = vals.length;
    const bit = new Int32Array(m + 1);
    function add(idx) {
      for (let i = idx; i <= m; i += i & -i) bit[i]++;
    }
    function query(idx) {
      let s = 0;
      for (let i = idx; i > 0; i -= i & -i) s += bit[i];
      return s;
    }
    let ans = 0;
    for (let i = 0; i < n; i++) {
      let lo = 0, hi = m - 1;
      const x = a[i];
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (vals[mid] >= x) hi = mid;
        else lo = mid + 1;
      }
      const rank = lo + 1;
      const less = query(rank - 1);
      const greater = i - query(rank);
      ans += less < greater ? less : greater;
      add(rank);
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
