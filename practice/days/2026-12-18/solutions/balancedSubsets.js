const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number);
let idx = 0;
const MOD = 998244353;

function solve() {
  const t = input[idx++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = input[idx++];
    const V = 3 * n + 3;
    const has = new Uint8Array(V + 1);
    for (let i = 0; i < n; i++) has[input[idx++]] = 1;
    const dp = [new Array(V + 1).fill(0), new Array(V + 1).fill(0), new Array(V + 1).fill(0), new Array(V + 1).fill(0)];
    for (let p = 1; p <= V; p++) {
      if (!has[p]) continue;
      if (p + 1 <= V && has[p + 1]) dp[0][p] = 1;
      if (p + 2 <= V && has[p + 2]) dp[2][p] = 1;
    }
    let ans = (n + n * (n - 1) / 2) % MOD;
    for (let p = V; p >= 1; p--) {
      if (!has[p]) continue;
      for (let g = 1; g <= 2; g++) for (let f = 0; f < 2; f++) {
        const cur = dp[(g - 1) * 2 + f][p];
        if (!cur) continue;
        const q = p + g;
        for (let x = q - 3; x <= q - 2; x++) {
          if (x < 1 || x >= p || !has[x]) continue;
          if (f === 1 && x !== q - 3) continue;
          const ng = p - x, nf = g === 1 ? 1 : 0;
          const id = (ng - 1) * 2 + nf;
          dp[id][x] = (dp[id][x] + cur) % MOD;
          ans = (ans + cur) % MOD;
        }
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
