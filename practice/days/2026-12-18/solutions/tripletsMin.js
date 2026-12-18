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
    const n = nextInt();
    const q = nextInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    a.sort();
    const pref = new Float64Array(n - 1);
    for (let i = 0; i < n - 2; i++) {
      const rem = n - 1 - i;
      const cnt = (rem * (rem - 1)) / 2;
      pref[i + 1] = pref[i] + cnt;
    }
    for (let qi = 0; qi < q; qi++) {
      const k = nextInt();
      let l = 1, r = n - 2;
      while (l < r) {
        const mid = (l + r) >> 1;
        if (pref[mid] >= k) r = mid;
        else l = mid + 1;
      }
      out.push(a[l - 1]);
    }
  }
  console.log(out.join('\n'));
}
solve();

