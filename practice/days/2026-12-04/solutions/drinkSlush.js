const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const m = parseInt(toks[ptr++], 10);
    const c = new Int32Array(m + 1);
    for (let i = 1; i <= m; i++) c[i] = parseInt(toks[ptr++], 10);
    const d = new Int32Array(n);
    const f = new Float64Array(n);
    const b = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      d[i] = parseInt(toks[ptr++], 10);
      f[i] = parseInt(toks[ptr++], 10);
      b[i] = parseInt(toks[ptr++], 10);
    }
    const res = new Int32Array(n);
    let profit = 0;
    for (let i = 0; i < n; i++) {
      if (c[d[i]] > 0) {
        c[d[i]]--;
        res[i] = d[i];
        profit += f[i];
      }
    }
    let flav = 1;
    for (let i = 0; i < n; i++) {
      if (res[i] === 0) {
        while (c[flav] === 0) flav++;
        c[flav]--;
        res[i] = flav;
        profit += b[i];
      }
    }
    out.push(String(profit));
    out.push(res.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
