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
    for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
    if ((n & 1) === 1) {
      out.push('NO');
      continue;
    }
    const h = n >> 1;
    let ok = true;
    for (let i = 0; i < h; i++) {
      const u = a[i];
      const v = a[i + h];
      if (u === -1 && v === -1) {
        a[i] = 1;
        a[i + h] = 1;
      } else if (u === -1) {
        a[i] = v;
      } else if (v === -1) {
        a[i + h] = u;
      } else if (u !== v) {
        ok = false;
        break;
      }
    }
    if (!ok) {
      out.push('NO');
    } else {
      out.push('YES');
      out.push(a.join(' '));
    }
  }
  console.log(out.join('\n'));
}

solve();
