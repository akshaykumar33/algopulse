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
  const MOD = 1000000007;
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const a = new Int32Array(n);
    const seen = new Uint8Array(n + 2);
    for (let i = 0; i < n; i++) {
      a[i] = nextInt();
      if (a[i] <= n) seen[a[i]] = 1;
    }
    let M = 0;
    while (seen[M]) M++;
    if (M === 0) {
      let ans = 1;
      for (let i = 0; i < n - 1; i++) ans = (ans * 2) % MOD;
      out.push(ans);
      continue;
    }
    const cnt = new Int32Array(M);
    let have = 0, l = 0;
    const dp = new Int32Array(n + 1);
    const pref = new Int32Array(n + 2);
    dp[0] = 1;
    pref[1] = 1;
    for (let r = 0; r < n; r++) {
      const v = a[r];
      if (v < M) {
        if (cnt[v] === 0) have++;
        cnt[v]++;
      }
      while (have === M) {
        const lv = a[l];
        if (lv < M && cnt[lv] === 1) break;
        if (lv < M) cnt[lv]--;
        l++;
      }
      if (have === M) {
        dp[r + 1] = pref[l + 1];
      }
      pref[r + 2] = (pref[r + 1] + dp[r + 1]) % MOD;
    }
    out.push(dp[n]);
  }
  console.log(out.join('\n'));
}
solve();

