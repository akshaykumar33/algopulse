const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!tokens[0]) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(tokens[ptr++], 10);
    for (let i = 0; i < n; i++) b[i] = parseInt(tokens[ptr++], 10);
    let minVal = n;
    for (let k = 0; k < n; k++) {
      const v = (a[0] + b[k]) % n;
      if (v < minVal) minVal = v;
    }
    const cands = [];
    for (let k = 0; k < n; k++) {
      if ((a[0] + b[k]) % n === minVal) cands.push(k);
    }
    let bestK = cands[0];
    if (cands.length > 1) {
      const k1 = cands[0];
      const k2 = cands[1];
      for (let i = 0; i < n; i++) {
        const v1 = (a[i] + b[(k1 + i) % n]) % n;
        const v2 = (a[i] + b[(k2 + i) % n]) % n;
        if (v1 !== v2) {
          if (v2 < v1) bestK = k2;
          break;
        }
      }
    }
    const res = new Array(n);
    for (let i = 0; i < n; i++) {
      res[i] = (a[i] + b[(bestK + i) % n]) % n;
    }
    out.push(res.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
