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
    const a = new Float64Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    let ans = 0;
    for (let i = 1; i < n; i += 2) {
      if (a[i - 1] > a[i]) {
        ans += a[i - 1] - a[i];
        a[i - 1] = a[i];
      }
      if (i + 1 < n) {
        const s = a[i - 1] + a[i + 1];
        if (s > a[i]) {
          const d = s - a[i];
          ans += d;
          a[i + 1] = Math.max(0, a[i + 1] - d);
        }
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();

