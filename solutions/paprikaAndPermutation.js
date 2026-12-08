const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const used = new Uint8Array(n + 1);
    const rem = [];
    for (let i = 0; i < n; i++) {
      const v = parseInt(toks[ptr++], 10);
      if (v <= n && used[v] === 0) used[v] = 1;
      else rem.push(v);
    }
    rem.sort((a, b) => a - b);
    let idx = 0;
    let ok = true;
    for (let v = 1; v <= n; v++) {
      if (used[v]) continue;
      if (rem[idx] <= 2 * v) {
        ok = false;
        break;
      }
      idx++;
    }
    out.push(ok ? rem.length : -1);
  }
  console.log(out.join('\n'));
}

solve();
