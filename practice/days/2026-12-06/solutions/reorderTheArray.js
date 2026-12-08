const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
  a.sort();
  let i = 0;
  let j = 0;
  let ans = 0;
  while (j < n) {
    while (j < n && a[j] <= a[i]) j++;
    if (j < n) {
      ans++;
      i++;
      j++;
    }
  }
  console.log(ans);
}

solve();
