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
  const m = nextInt();
  const cnt = new Int32Array(n);
  const minD = new Int32Array(n).fill(n + 1);
  for (let i = 0; i < m; i++) {
    const a = nextInt() - 1;
    const b = nextInt() - 1;
    cnt[a]++;
    const d = (b - a + n) % n;
    if (d < minD[a]) minD[a] = d;
  }
  const out = new Array(n);
  for (let s = 0; s < n; s++) {
    let best = 0;
    for (let u = 0; u < n; u++) {
      if (cnt[u] === 0) continue;
      const dist = (u - s + n) % n;
      const t = dist + (cnt[u] - 1) * n + minD[u];
      if (t > best) best = t;
    }
    out[s] = best;
  }
  console.log(out.join(' '));
}

solve();
