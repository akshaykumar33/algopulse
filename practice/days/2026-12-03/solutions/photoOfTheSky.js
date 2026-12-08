const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const m = 2 * n;
  const a = new Int32Array(m);
  for (let i = 0; i < m; i++) a[i] = parseInt(toks[ptr++], 10);
  a.sort();
  if (n === 1) {
    console.log(0);
    return;
  }
  let ans = BigInt(a[n - 1] - a[0]) * BigInt(a[m - 1] - a[n]);
  const span = BigInt(a[m - 1] - a[0]);
  for (let i = 1; i < n; i++) {
    const area = span * BigInt(a[i + n - 1] - a[i]);
    if (area < ans) ans = area;
  }
  console.log(ans.toString());
}

solve();
