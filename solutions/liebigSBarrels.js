const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const k = parseInt(toks[ptr++], 10);
  const l = parseInt(toks[ptr++], 10);
  const m = n * k;
  const a = new Int32Array(m);
  for (let i = 0; i < m; i++) a[i] = parseInt(toks[ptr++], 10);
  a.sort();
  let cnt = 0;
  while (cnt < m && a[cnt] <= a[0] + l) cnt++;
  if (cnt < n) {
    console.log(0);
    return;
  }
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const pos = Math.min(cnt - (n - i), i * k);
    ans += a[pos];
  }
  console.log(ans);
}

solve();
