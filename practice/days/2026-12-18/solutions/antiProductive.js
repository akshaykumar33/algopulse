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
    const L = nextInt();
    const a = new Float64Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    a.sort((x, y) => y - x);
    const pref = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) pref[i + 1] = pref[i] + a[i];
    const sq = Math.floor(Math.sqrt(L - 1));
    const cands = [0, sq];
    for (let i = 1; i < n; i++) {
      if (a[i] >= 0 && a[i] <= sq) cands.push(a[i]);
    }
    const maxA = a[0];
    if (maxA > 0) cands.push(Math.floor((L - 1) / maxA));
    let ans = 1e30;
    for (const Y of cands) {
      if (Y < 0 || Y > sq) continue;
      const X = Y === 0 ? maxA : Math.min(maxA, Math.floor((L - 1) / Y));
      let cost = maxA > X ? maxA - X : 0;
      let l = 1, r = n;
      while (l < r) {
        const m = (l + r) >> 1;
        if (a[m] > Y) l = m + 1;
        else r = m;
      }
      cost += (pref[l] - pref[1]) - (l - 1) * Y;
      if (cost < ans) ans = cost;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();

