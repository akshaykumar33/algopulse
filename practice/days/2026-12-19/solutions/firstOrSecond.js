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
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = new Float64Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    const suff = new Float64Array(n + 1);
    for (let i = n - 1; i >= 0; i--) suff[i] = suff[i + 1] + a[i];
    let pref = 0;
    let ans = -1e30;
    for (let i = 0; i < n; i++) {
      const cand = pref - suff[i + 1];
      if (cand > ans) ans = cand;
      pref += i === 0 ? a[0] : Math.abs(a[i]);
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();

