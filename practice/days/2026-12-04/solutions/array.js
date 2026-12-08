const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const k = parseInt(toks[ptr++], 10);
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
  const freq = new Int32Array(100001);
  let distinct = 0;
  let r = 0;
  while (r < n) {
    if (freq[a[r]] === 0) distinct++;
    freq[a[r]]++;
    if (distinct === k) break;
    r++;
  }
  if (distinct < k) {
    console.log('-1 -1');
    return;
  }
  let l = 0;
  while (freq[a[l]] > 1) {
    freq[a[l]]--;
    l++;
  }
  console.log((l + 1) + ' ' + (r + 1));
}

solve();
