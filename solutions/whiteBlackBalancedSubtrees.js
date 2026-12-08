const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const par = new Int32Array(n + 1);
    for (let i = 2; i <= n; i++) par[i] = parseInt(toks[ptr++], 10);
    const s = toks[ptr++];
    const bal = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) bal[i] = s[i - 1] === 'W' ? 1 : -1;
    let ans = 0;
    for (let i = n; i >= 1; i--) {
      if (bal[i] === 0) ans++;
      if (i > 1) bal[par[i]] += bal[i];
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
