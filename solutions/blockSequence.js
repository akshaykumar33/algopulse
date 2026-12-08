const fs = require('fs');

function solve() {
  const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!data[0]) return;
  let ptr = 0;
  const t = parseInt(data[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(data[ptr++], 10);
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(data[ptr++], 10);
    const dp = new Int32Array(n + 1);
    dp[n] = 0;
    for (let i = n - 1; i >= 0; i--) {
      let best = dp[i + 1] + 1;
      const nxt = i + 1 + a[i];
      if (a[i] >= 1 && nxt <= n && dp[nxt] < best) {
        best = dp[nxt];
      }
      dp[i] = best;
    }
    out.push(dp[0]);
  }
  console.log(out.join('\n'));
}

solve();
