const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const a = parseInt(toks[ptr++], 10);
    const b = parseInt(toks[ptr++], 10);
    const n = a + b;
    const seen = new Uint8Array(n + 1);
    for (const sA of [Math.ceil(n / 2), Math.floor(n / 2)]) {
      const lo = Math.max(0, sA - a);
      const hi = Math.min(sA, b);
      for (let x = lo; x <= hi; x++) seen[a - sA + 2 * x] = 1;
    }
    const vals = [];
    for (let k = 0; k <= n; k++) if (seen[k]) vals.push(k);
    out.push(String(vals.length));
    out.push(vals.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
