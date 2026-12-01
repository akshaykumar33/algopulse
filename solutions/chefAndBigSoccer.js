const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const MOD = 1000000007;

function solve() {
  if (!tokens[0]) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const m = parseInt(tokens[ptr++], 10);
    const s = parseInt(tokens[ptr++], 10);
    let dp = new Int32Array(n);
    dp[s - 1] = 1;
    for (let i = 0; i < m; i++) {
      const x = parseInt(tokens[ptr++], 10);
      const ndp = new Int32Array(n);
      for (let j = 0; j < n; j++) {
        const v = dp[j];
        if (v === 0) continue;
        if (j - x >= 0) {
          let nv = ndp[j - x] + v;
          if (nv >= MOD) nv -= MOD;
          ndp[j - x] = nv;
        }
        if (j + x < n) {
          let nv = ndp[j + x] + v;
          if (nv >= MOD) nv -= MOD;
          ndp[j + x] = nv;
        }
      }
      dp = ndp;
    }
    const res = new Array(n);
    for (let i = 0; i < n; i++) res[i] = dp[i];
    out.push(res.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
