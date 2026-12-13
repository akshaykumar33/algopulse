const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const n = parseInt(tokens[ptr++], 10);
  const k = parseInt(tokens[ptr++], 10);
  const m = parseInt(tokens[ptr++], 10);
  const a = new Int32Array(n);
  let total = 0;
  for (let i = 0; i < n; i++) {
    const val = parseInt(tokens[ptr++], 10);
    a[i] = val;
    total += val;
  }
  a.sort();

  let pref = 0;
  let ans = 0;
  const maxDel = n - 1 < m ? n - 1 : m;
  for (let d = 0; d <= maxDel; d++) {
    const rem = n - d;
    const sum = total - pref;
    const maxInc = rem * k;
    const inc = m - d < maxInc ? m - d : maxInc;
    const avg = (sum + inc) / rem;
    if (avg > ans) ans = avg;
    pref += a[d];
  }
  console.log(ans.toFixed(10));
}

solve();
