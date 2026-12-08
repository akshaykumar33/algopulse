const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    let sum = 0;
    let mx = 0;
    for (let i = 0; i < n; i++) {
      const v = parseInt(toks[ptr++], 10);
      sum += v;
      if (v > mx) mx = v;
    }
    const q = Math.floor((sum + n - 2) / (n - 1)) * (n - 1);
    const target = Math.max(mx * (n - 1), q);
    out.push(target - sum);
  }
  console.log(out.join('\n'));
}

solve();
