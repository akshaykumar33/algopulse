const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const a = new Int32Array(n);
    let s0 = 0;
    let s1 = 0;
    for (let i = 0; i < n; i++) {
      a[i] = parseInt(toks[ptr++], 10);
      if ((i & 1) === 0) s0 += a[i];
      else s1 += a[i];
    }
    const keepPar = s0 >= s1 ? 0 : 1;
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) b[i] = (i & 1) === keepPar ? a[i] : 1;
    out.push(b.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
