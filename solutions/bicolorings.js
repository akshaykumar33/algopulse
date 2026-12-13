const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens.length || !tokens[0]) return;
  const n = parseInt(tokens[0], 10);
  const k = parseInt(tokens[1], 10);
  const MOD = 998244353;
  const delta = [
    [0, 1, 1, 1],
    [0, 0, 2, 0],
    [0, 2, 0, 0],
    [1, 1, 1, 0]
  ];
  let dp = [
    new Int32Array(k + 3),
    new Int32Array(k + 3),
    new Int32Array(k + 3),
    new Int32Array(k + 3)
  ];
  let ndp = [
    new Int32Array(k + 3),
    new Int32Array(k + 3),
    new Int32Array(k + 3),
    new Int32Array(k + 3)
  ];
  dp[0][1] = 1;
  dp[1][2] = 1;
  dp[2][2] = 1;
  dp[3][1] = 1;
  for (let col = 2; col <= n; col++) {
    for (let s = 0; s < 4; s++) ndp[s].fill(0);
    for (let c = 1; c <= k; c++) {
      for (let s1 = 0; s1 < 4; s1++) {
        const val = dp[s1][c];
        if (val === 0) continue;
        const dRow = delta[s1];
        for (let s2 = 0; s2 < 4; s2++) {
          const nc = c + dRow[s2];
          if (nc <= k) {
            ndp[s2][nc] = (ndp[s2][nc] + val) % MOD;
          }
        }
      }
    }
    const tmp = dp;
    dp = ndp;
    ndp = tmp;
  }
  const ans = ((dp[0][k] + dp[1][k]) % MOD + (dp[2][k] + dp[3][k]) % MOD) % MOD;
  console.log(ans);
}

solve();
