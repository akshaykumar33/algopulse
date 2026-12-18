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
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt(), D = nextInt();
    const p = new Int32Array(n);
    const s = new Int32Array(n);
    for (let i = 0; i < n; i++) p[i] = nextInt();
    for (let i = 0; i < n; i++) s[i] = nextInt();
    const idx = Array.from({ length: n }, (_, i) => i);
    idx.sort((a, b) => p[a] - p[b]);
    const prefMax = new Int32Array(n);
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const id = idx[i];
      prefMax[i] = i === 0 ? s[id] : Math.max(prefMax[i - 1], s[id]);
      if (p[id] <= D && s[id] > ans) ans = s[id];
    }
    let l = 0;
    for (let r = n - 1; r >= 0; r--) {
      const pr = p[idx[r]];
      if (pr > D) continue;
      while (l < r && pr + p[idx[l]] <= D) l++;
      const lim = Math.min(l - 1, r - 1);
      if (lim >= 0) {
        const cand = s[idx[r]] + prefMax[lim];
        if (cand > ans) ans = cand;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();

