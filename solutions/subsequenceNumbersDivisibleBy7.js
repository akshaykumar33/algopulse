const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const MOD = 1000000007;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    let dp = [0, 0, 0, 0, 0, 0, 0];
    for (let i = 0; i < n; i++) {
      const x = parseInt(toks[ptr++], 10);
      let p10 = 1;
      let tmp = x;
      while (tmp > 0) {
        p10 = (p10 * 10) % 7;
        tmp = Math.floor(tmp / 10);
      }
      const r = x % 7;
      const ndp = dp.slice();
      ndp[r] = (ndp[r] + 1) % MOD;
      for (let d = 0; d < 7; d++) {
        if (dp[d] === 0) continue;
        const nr = (d * p10 + r) % 7;
        ndp[nr] = (ndp[nr] + dp[d]) % MOD;
      }
      dp = ndp;
    }
    out.push(dp[0]);
  }
  console.log(out.join('\n'));
}

solve();
