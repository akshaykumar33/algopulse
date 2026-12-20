const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

const MOD = 998244353;
const out = [];

function mulMod(a, b) {
  return (((a >>> 15) * b) % MOD * 32768 + (a & 32767) * b) % MOD;
}

function solve() {
  const T = Number(tokens[idx++]);
  for (let t = 0; t < T; t++) {
    const n = Number(tokens[idx++]);
    const m = Number(tokens[idx++]);

    const comb = new Int32Array(m + 1);
    comb[0] = 1;
    for (let i = 1; i <= m; i++) {
      for (let j = i; j >= 1; j--) {
        let v = comb[j] + comb[j - 1];
        if (v >= MOD) v -= MOD;
        comb[j] = v;
      }
    }

    const coef = new Int32Array(m + 1);
    const cur = new Int32Array(m + 1);
    const base = new Int32Array(m + 1);
    for (let j = 1; j <= m; j++) {
      coef[j] = (j & 1) === 1 ? comb[j] : (MOD - comb[j]) % MOD;
      base[j] = n - j;
      cur[j] = 1;
    }

    const f = new Int32Array(n + 1);
    f[0] = 1;
    for (let k = 1; k <= n; k++) {
      let s = 0;
      for (let j = 1; j <= m; j++) {
        const p = mulMod(cur[j], base[j]);
        cur[j] = p;
        s += mulMod(coef[j], p);
        if (s >= MOD) s -= MOD;
      }
      f[k] = s;
    }

    const dp = new Int32Array(n + 1);
    dp[0] = 1;
    for (let i = 1; i <= n; i++) {
      let s = f[i];
      for (let p = 1; p <= i; p++) {
        s += mulMod(dp[p - 1], f[i - p]);
        if (s >= MOD) s -= MOD;
      }
      dp[i] = s;
    }
    out.push(dp[n]);
  }
}

solve();
console.log(out.join('\n'));
