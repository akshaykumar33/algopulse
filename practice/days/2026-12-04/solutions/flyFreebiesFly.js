const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
  const T = parseInt(toks[ptr++], 10);
  a.sort();
  let l = 0;
  let ans = 0;
  for (let r = 0; r < n; r++) {
    while (a[r] - a[l] > T) l++;
    if (r - l + 1 > ans) ans = r - l + 1;
  }
  console.log(ans);
}

solve();
