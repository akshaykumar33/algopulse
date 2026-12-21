const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const MOD = 1000000007;

function pow2(n) {
  let res = 1;
  let b = 2;
  let e = n;
  while (e > 0) {
    if (e & 1) res = (res * b) % MOD;
    b = (b * b) % MOD;
    e >>= 1;
  }
  return res;
}

const out = [];

function solve() {
  const T = Number(input[ptr++]);
  for (let tc = 0; tc < T; tc++) {
    const n = Number(input[ptr++]);
    const cnt = new Int32Array(101);
    const dp = new Int32Array(101 * 200);
    let total = 0;
    for (let i = 0; i < n; i++) {
      const x = Number(input[ptr++]);
      const base = x * 200 + 100;
      for (let p = 1; p <= 100; p++) {
        const cp = cnt[p];
        if (cp === 0) continue;
        const di = x - p + 100;
        let add = dp[p * 200 + di] + cp;
        if (add >= MOD) add -= MOD;
        const idx = base + (x - p);
        let v = dp[idx] + add;
        if (v >= MOD) v -= MOD;
        dp[idx] = v;
        total += add;
        if (total >= MOD) total -= MOD;
      }
      cnt[x]++;
    }
    const ap = (1 + n + total) % MOD;
    let ans = pow2(n) - ap;
    if (ans < 0) ans += MOD;
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
