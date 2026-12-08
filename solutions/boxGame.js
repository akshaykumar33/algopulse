const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    let k = parseInt(toks[ptr++], 10);
    const p = parseInt(toks[ptr++], 10);
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
    if (k > 2 * n + 2) k = 2 * n + (k & 1);
    let dp = new Int32Array(a);
    let curP = p ^ ((k - 1) & 1);
    for (let step = 1; step < k; step++) {
      const ndp = new Int32Array(n);
      for (let i = 0; i < n; i++) {
        const l = i > 0 ? dp[i - 1] : (curP === 0 ? -1 : 2e9);
        const r = i + 1 < n ? dp[i + 1] : (curP === 0 ? -1 : 2e9);
        ndp[i] = curP === 0 ? (l > r ? l : r) : (l < r ? l : r);
      }
      dp = ndp;
      curP ^= 1;
    }
    let ans = dp[0];
    for (let i = 1; i < n; i++) {
      if (p === 0 ? dp[i] > ans : dp[i] < ans) ans = dp[i];
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
