const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const inDeg = new Int32Array(n + 1);
    for (let i = 0; i < n - 1; i++) {
      ptr++;
      inDeg[parseInt(toks[ptr++], 10)]++;
    }
    let ans = 0;
    for (let i = 1; i <= n; i++) {
      if (inDeg[i] > 1) ans += inDeg[i] - 1;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
