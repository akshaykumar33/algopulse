const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function addBit(bit, idx, n) {
  for (; idx <= n; idx += idx & -idx) bit[idx]++;
}

function queryBit(bit, idx) {
  let s = 0;
  for (; idx > 0; idx -= idx & -idx) s += bit[idx];
  return s;
}

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const bit = new Int32Array(n + 1);
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const x = parseInt(toks[ptr++], 10);
      ans += i - queryBit(bit, x - 1);
      addBit(bit, x, n);
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
