const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const m = parseInt(toks[ptr++], 10);
    const g = new Array(n);
    const rd = new Int32Array(n);
    const cd = new Int32Array(m);
    for (let i = 0; i < n; i++) {
      g[i] = toks[ptr++];
      for (let j = 0; j < m; j++) {
        if (g[i][j] === '.') {
          rd[i]++;
          cd[j]++;
        }
      }
    }
    let ans = 1e9;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < m; j++) {
        const cur = rd[i] + cd[j] - (g[i][j] === '.' ? 1 : 0);
        if (cur < ans) ans = cur;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
