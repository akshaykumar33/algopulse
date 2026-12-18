'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const L = BigInt(tokens[ptr++]);
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = BigInt(tokens[ptr++]);
    a.sort((x, y) => (x > y ? -1 : x < y ? 1 : 0));
    const pref = new Array(n + 1).fill(0n);
    for (let i = 0; i < n; i++) pref[i + 1] = pref[i] + a[i];
    const Lm1 = L - 1n;
    let sq = 0n;
    if (Lm1 > 0n) {
      let x = Lm1, y = (x + 1n) >> 1n;
      while (y < x) { x = y; y = (x + Lm1 / x) >> 1n; }
      sq = x;
    }
    const cands = [0n, sq];
    const maxA = a[0];
    if (maxA > 0n && Lm1 >= 0n) cands.push(Lm1 / maxA);
    for (let i = 1; i < n; i++) {
      if (a[i] >= 0n && a[i] <= sq) cands.push(a[i]);
    }
    let ans = null;
    for (const Y of cands) {
      if (Y < 0n || Y > sq) continue;
      const X = Y === 0n ? maxA : (Lm1 / Y < maxA ? Lm1 / Y : maxA);
      let cost = maxA > X ? maxA - X : 0n;
      let l = 1, r = n;
      while (l < r) {
        const m = (l + r) >> 1;
        if (a[m] > Y) l = m + 1;
        else r = m;
      }
      cost += (pref[l] - pref[1]) - BigInt(l - 1) * Y;
      if (ans === null || cost < ans) ans = cost;
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}
solve();
