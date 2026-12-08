const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const t = parseInt(toks[ptr++], 10);
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
  let l = 0;
  let sum = 0;
  let ans = 0;
  for (let r = 0; r < n; r++) {
    sum += a[r];
    while (sum > t) sum -= a[l++];
    if (r - l + 1 > ans) ans = r - l + 1;
  }
  console.log(ans);
}

solve();
