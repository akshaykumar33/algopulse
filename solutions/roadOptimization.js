const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

function solve() {
  const n = readInt();
  const l = readInt();
  const k = readInt();
  const d = new Int32Array(n + 1);
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) d[i] = readInt();
  d[n] = l;
  for (let i = 0; i < n; i++) a[i] = readInt();
  const w = k + 1;
  const dp = new Float64Array((n + 1) * w);
  dp.fill(1e15);
  dp[0] = 0;
  for (let i = 1; i <= n; i++) {
    const baseI = i * w;
    for (let p = 0; p < i; p++) {
      const rem = i - p - 1;
      if (rem > k) continue;
      const cost = (d[i] - d[p]) * a[p];
      const baseP = p * w;
      const lim = k - rem;
      for (let j = 0; j <= lim; j++) {
        const cand = dp[baseP + j] + cost;
        if (cand < dp[baseI + j + rem]) {
          dp[baseI + j + rem] = cand;
        }
      }
    }
  }
  let ans = 1e15;
  const baseN = n * w;
  for (let j = 0; j <= k; j++) {
    if (dp[baseN + j] < ans) ans = dp[baseN + j];
  }
  console.log(ans);
}

solve();
