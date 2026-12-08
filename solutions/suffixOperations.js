const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const a = new Float64Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
    let total = 0;
    for (let i = 1; i < n; i++) total += Math.abs(a[i] - a[i - 1]);
    let best = Math.max(Math.abs(a[1] - a[0]), Math.abs(a[n - 1] - a[n - 2]));
    for (let i = 1; i + 1 < n; i++) {
      const save = Math.abs(a[i] - a[i - 1]) + Math.abs(a[i + 1] - a[i]) - Math.abs(a[i + 1] - a[i - 1]);
      if (save > best) best = save;
    }
    out.push(total - best);
  }
  console.log(out.join('\n'));
}

solve();
