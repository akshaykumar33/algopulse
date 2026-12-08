const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const f = new Int32Array(n);
    const c = new Int32Array(n);
    for (let i = 0; i < n; i++) f[i] = parseInt(toks[ptr++], 10);
    for (let i = 0; i < n; i++) c[i] = parseInt(toks[ptr++], 10);
    const ord = new Int32Array(n);
    for (let i = 0; i < n; i++) ord[i] = i;
    ord.sort((a, b) => c[a] - c[b]);
    let rem = n;
    let ans = 0;
    for (let i = 0; i < n && rem > 0; i++) {
      const idx = ord[i];
      const take = f[idx] < rem ? f[idx] : rem;
      ans += take * c[idx];
      rem -= take;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
