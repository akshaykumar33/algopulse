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
    const l = new Int32Array(n);
    const r = new Int32Array(n);
    const cnt = new Int32Array(2 * n + 2);
    for (let i = 0; i < n; i++) {
      l[i] = nextInt();
      r[i] = nextInt();
      if (l[i] === r[i]) cnt[l[i]]++;
    }
    const pref = new Int32Array(2 * n + 2);
    for (let i = 1; i <= 2 * n; i++) pref[i] = pref[i - 1] + (cnt[i] > 0 ? 1 : 0);
    let res = '';
    for (let i = 0; i < n; i++) {
      if (l[i] === r[i]) res += cnt[l[i]] === 1 ? '1' : '0';
      else res += (pref[r[i]] - pref[l[i] - 1] < r[i] - l[i] + 1) ? '1' : '0';
    }
    out.push(res);
  }
  console.log(out.join('\n'));
}
solve();

