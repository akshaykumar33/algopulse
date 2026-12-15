const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const t = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(tokens[ptr++], 10);
    let best = 1e9;
    let target = a[0];
    while (true) {
      let ops = 0;
      let ok = true;
      for (let i = 0; i < n; i++) {
        let x = a[i];
        while (x > target) {
          x >>>= 1;
          ops++;
        }
        if (x !== target) {
          ok = false;
          break;
        }
      }
      if (ok && ops < best) best = ops;
      if (target === 0) break;
      target >>>= 1;
    }
    out.push(best);
  }
  console.log(out.join('\n'));
}

solve();
