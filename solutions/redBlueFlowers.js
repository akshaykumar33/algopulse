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
    const r = new Int32Array(n);
    const b = new Int32Array(n);
    let sumR = 0;
    for (let i = 0; i < n; i++) { r[i] = nextInt(); sumR += r[i]; }
    for (let i = 0; i < n; i++) b[i] = nextInt();
    let dp = new Int32Array(sumR + 1).fill(-1);
    dp[0] = 0;
    let curMaxR = 0;
    for (let i = 0; i < n; i++) {
      const ri = r[i], bi = b[i];
      const ndp = new Int32Array(sumR + 1).fill(-1);
      for (let x = 0; x <= curMaxR; x++) {
        if (dp[x] < 0) continue;
        if (dp[x] + bi > ndp[x]) ndp[x] = dp[x] + bi;
        if (dp[x] > ndp[x + ri]) ndp[x + ri] = dp[x];
      }
      dp = ndp;
      curMaxR += ri;
    }
    let ans = 0;
    for (let x = 0; x <= sumR; x++) {
      if (dp[x] >= 0) {
        const cur = x < dp[x] ? x : dp[x];
        if (cur > ans) ans = cur;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();

