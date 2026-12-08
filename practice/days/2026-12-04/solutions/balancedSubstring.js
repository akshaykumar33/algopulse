const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[0], 10);
  const s = toks[1];
  const first = new Int32Array(2 * n + 1).fill(-2);
  first[n] = -1;
  let bal = 0;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    bal += s[i] === '1' ? 1 : -1;
    const idx = bal + n;
    if (first[idx] === -2) first[idx] = i;
    else if (i - first[idx] > ans) ans = i - first[idx];
  }
  console.log(ans);
}

solve();
