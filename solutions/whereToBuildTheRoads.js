const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const u = new Float64Array(n);
    const v = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      const x = parseInt(toks[ptr++], 10);
      const y = parseInt(toks[ptr++], 10);
      u[i] = x + y;
      v[i] = x - y;
    }
    u.sort();
    v.sort();
    let best = Infinity;
    for (let i = 1; i < n; i++) {
      const du = u[i] - u[i - 1];
      const dv = v[i] - v[i - 1];
      if (du < best) best = du;
      if (dv < best) best = dv;
    }
    out.push((best / 2).toFixed(6).replace(/\.?0+$/, ''));
  }
  console.log(out.join('\n'));
}

solve();
