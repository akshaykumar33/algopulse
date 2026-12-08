const fs = require('fs');

function solve() {
  const toks = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!toks[0]) return;
  const MOD = 1000000007;
  const t = parseInt(toks[0], 10);
  const qs = new Int32Array(t);
  let maxN = 2;
  for (let i = 0; i < t; i++) {
    const v = parseInt(toks[i + 1], 10);
    qs[i] = v;
    if (v > maxN) maxN = v;
  }
  const dp = new Int32Array(maxN + 1);
  dp[0] = 1;
  dp[1] = 1;
  dp[2] = 2;
  for (let i = 3; i <= maxN; i++) {
    dp[i] = (dp[i - 1] + dp[i - 2] + dp[i - 3]) % MOD;
  }
  const out = [];
  for (let i = 0; i < t; i++) {
    out.push(dp[qs[i]]);
  }
  console.log(out.join('\n'));
}

solve();
