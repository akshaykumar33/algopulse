const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const a = new Float64Array(n);
    const pref = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) {
      a[i] = parseInt(toks[ptr++], 10);
      pref[i + 1] = pref[i] + a[i];
    }
    let dp = new Float64Array(a);
    for (let len = 2; len <= n; len++) {
      const ndp = new Float64Array(n - len + 1);
      for (let l = 0; l + len <= n; l++) {
        const r = l + len - 1;
        const sR = pref[r + 1] - pref[l + 1];
        const sL = pref[r] - pref[l];
        ndp[l] = 0.5 * (a[l] + sR - dp[l + 1] + a[r] + sL - dp[l]);
      }
      dp = ndp;
    }
    out.push(dp[0].toFixed(15));
  }
  console.log(out.join('\n'));
}

solve();
