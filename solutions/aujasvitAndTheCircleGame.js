const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const m = parseInt(toks[ptr++], 10);
    const x = parseInt(toks[ptr++], 10);
    const dp = new Int32Array(x);
    dp[0] = 1;
    for (let i = 2; i <= x; i++) {
      const rem = ((m - 1) % i) + 1;
      const prev = dp[i - 2];
      dp[i - 1] = prev >= rem ? prev + 1 : prev;
    }
    out.push(dp.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
