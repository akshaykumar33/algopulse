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
  let m = nextInt();
  const k = nextInt();
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = nextInt();
  let rem = 0, ans = 0;
  for (let i = n - 1; i >= 0; i--) {
    if (a[i] > rem) {
      if (m === 0) break;
      m--;
      rem = k;
    }
    rem -= a[i];
    ans++;
  }
  console.log(ans);
}
solve();
