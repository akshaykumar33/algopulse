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
  const MOD = 998244353;
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const p = new Int32Array(n);
    for (let i = 0; i < n; i++) p[i] = nextInt();
    const prefMax = new Int32Array(n);
    const suffMin = new Int32Array(n);
    for (let i = 0; i < n; i++) prefMax[i] = i === 0 ? p[i] : Math.max(prefMax[i - 1], p[i]);
    for (let i = n - 1; i >= 0; i--) suffMin[i] = i === n - 1 ? p[i] : Math.min(suffMin[i + 1], p[i]);
    let cnt = 0;
    for (let i = 0; i < n; i++) {
      const okL = i === 0 || prefMax[i - 1] < p[i];
      const okR = i === n - 1 || suffMin[i + 1] > p[i];
      if (okL && okR) cnt++;
    }
    let ans = 1;
    for (let i = 0; i < cnt; i++) ans = (ans * 2) % MOD;
    if (cnt === n) ans = (ans - 1 + MOD) % MOD;
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();

