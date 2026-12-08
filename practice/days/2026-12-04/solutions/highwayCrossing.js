const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const eps = 1e-6;
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const s = parseInt(toks[ptr++], 10);
    const y = parseInt(toks[ptr++], 10);
    const v = new Array(n);
    const d = new Array(n);
    const p = new Array(n);
    const c = new Array(n);
    for (let i = 0; i < n; i++) v[i] = parseInt(toks[ptr++], 10);
    for (let i = 0; i < n; i++) d[i] = parseInt(toks[ptr++], 10);
    for (let i = 0; i < n; i++) p[i] = parseInt(toks[ptr++], 10);
    for (let i = 0; i < n; i++) c[i] = parseInt(toks[ptr++], 10);
    const dt = y / s;
    let cur = 0;
    for (let i = 0; i < n; i++) {
      let l;
      let r;
      if (d[i] === 1) {
        l = (-eps - p[i]) / v[i];
        r = (c[i] + eps - p[i]) / v[i];
      } else {
        l = (p[i] - eps) / v[i];
        r = (p[i] + c[i] + eps) / v[i];
      }
      if (cur + dt < l || cur > r) cur += dt;
      else cur = r + dt;
    }
    out.push(cur.toFixed(6));
  }
  console.log(out.join('\n'));
}

solve();
