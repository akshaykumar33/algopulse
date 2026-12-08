const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const q = parseInt(toks[ptr++], 10);
    const pref = new Float64Array(n + 1);
    for (let i = 1; i < n; i++) {
      const b = parseInt(toks[ptr++], 10);
      const sign = (i & 1) === 1 ? 1 : -1;
      pref[i + 1] = pref[i] + sign * b;
    }
    for (let i = 0; i < q; i++) {
      let p = parseInt(toks[ptr++], 10);
      let r = parseInt(toks[ptr++], 10);
      if ((p & 1) === (r & 1)) {
        out.push('UNKNOWN');
      } else {
        if (p > r) { const tmp = p; p = r; r = tmp; }
        let s = pref[r] - pref[p];
        if ((p & 1) === 0) s = -s;
        out.push(String(s));
      }
    }
  }
  console.log(out.join('\n'));
}

solve();
