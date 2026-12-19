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
  const MOD = 998244353n;
  const MAXN = 200005;
  const fact = new Array(MAXN).fill(1n);
  const p2 = new Array(MAXN).fill(1n);
  for (let i = 1; i < MAXN; i++) {
    fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
    p2[i] = (p2[i - 1] * 2n) % MOD;
  }
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = nextInt();
    a.sort();
    let maxRun = 1, cntMax = 0, cur = 1;
    for (let i = 1; i < n; i++) {
      if (a[i] === a[i - 1] + 1) {
        cur++;
      } else {
        if (cur > maxRun) { maxRun = cur; cntMax = 1; }
        else if (cur === maxRun) cntMax++;
        cur = 1;
      }
    }
    if (cur > maxRun) { maxRun = cur; cntMax = 1; }
    else if (cur === maxRun) cntMax++;
    const ans = (((BigInt(cntMax) * p2[maxRun - 1]) % MOD) * fact[n - maxRun]) % MOD;
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}
solve();

