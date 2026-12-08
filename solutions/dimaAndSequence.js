const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function popcount(x) {
  let c = 0;
  while (x > 0) {
    c += x & 1;
    x >>= 1;
  }
  return c;
}

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const cnt = new Int32Array(35);
  for (let i = 0; i < n; i++) cnt[popcount(parseInt(toks[ptr++], 10))]++;
  let ans = 0;
  for (let i = 0; i < 35; i++) ans += (cnt[i] * (cnt[i] - 1)) / 2;
  console.log(ans);
}

solve();
