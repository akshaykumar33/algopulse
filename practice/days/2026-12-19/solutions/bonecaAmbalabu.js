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
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const a = new Int32Array(n);
    const cnt = new Int32Array(30);
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      a[i] = v;
      for (let b = 0; b < 30; b++) if ((v >> b) & 1) cnt[b]++;
    }
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const v = a[i];
      let cur = 0;
      for (let b = 0; b < 30; b++) {
        cur += (((v >> b) & 1) ? n - cnt[b] : cnt[b]) * (1 << b);
      }
      if (cur > ans) ans = cur;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();

