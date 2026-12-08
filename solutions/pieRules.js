const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
  let dp = 0;
  let suf = 0;
  for (let i = n - 1; i >= 0; i--) {
    const take = a[i] + (suf - dp);
    if (take > dp) dp = take;
    suf += a[i];
  }
  console.log((suf - dp) + ' ' + dp);
}

solve();
