const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const m = parseInt(toks[ptr++], 10);
  const v = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) v[i] = parseInt(toks[ptr++], 10);
  let ans = 0;
  for (let i = 0; i < m; i++) {
    const x = parseInt(toks[ptr++], 10);
    const y = parseInt(toks[ptr++], 10);
    ans += v[x] < v[y] ? v[x] : v[y];
  }
  console.log(ans);
}

solve();
