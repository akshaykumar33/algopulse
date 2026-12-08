const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const cnt = new Int32Array(n + 1);
    let totalRem = 0;
    for (let i = 0; i < n; i++) {
      const a = parseInt(toks[ptr++], 10);
      cnt[a]++;
      totalRem += n - a;
    }
    let greater = n;
    for (let v = 0; v < n; v++) {
      greater -= cnt[v];
      const mn = greater;
      const mx = totalRem - cnt[v] * (n - v) + greater;
      out.push(mn + ' ' + mx);
    }
  }
  console.log(out.join('\n'));
}

solve();
