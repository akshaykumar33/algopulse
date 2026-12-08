const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const pals = [];
  for (let v = 1; v <= 1000; v++) {
    const s = v.toString(2);
    let ok = true;
    for (let i = 0, j = s.length - 1; i < j; i++, j--) {
      if (s[i] !== s[j]) { ok = false; break; }
    }
    if (ok) pals.push(v);
  }
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    let n = parseInt(toks[ptr++], 10);
    const seq = [];
    for (let i = pals.length - 1; i >= 0 && n > 0; i--) {
      while (pals[i] <= n) {
        seq.push(pals[i]);
        n -= pals[i];
      }
    }
    out.push(String(seq.length));
    out.push(seq.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
