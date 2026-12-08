const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    let mn = 2e9;
    let mx = -1;
    for (let i = 0; i < n; i++) {
      const v = parseInt(toks[ptr++], 10);
      if (v < mn) mn = v;
      if (v > mx) mx = v;
    }
    const xs = [];
    while (mn < mx) {
      const x = mn & 1;
      xs.push(x);
      mn = Math.floor((mn + x) / 2);
      mx = Math.floor((mx + x) / 2);
    }
    out.push(String(xs.length));
    if (xs.length > 0 && xs.length <= n) out.push(xs.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
