const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const f = parseInt(toks[ptr++], 10);
  const gain = new Int32Array(n);
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const k = parseInt(toks[ptr++], 10);
    const l = parseInt(toks[ptr++], 10);
    const base = k < l ? k : l;
    const doub = 2 * k < l ? 2 * k : l;
    ans += base;
    gain[i] = doub - base;
  }
  gain.sort();
  for (let i = 0; i < f; i++) ans += gain[n - 1 - i];
  console.log(ans);
}

solve();
