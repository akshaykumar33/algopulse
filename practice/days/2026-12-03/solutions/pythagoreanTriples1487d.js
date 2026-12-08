const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const lim = 2 * n - 1;
    let a = Math.floor(Math.sqrt(lim));
    while ((a + 1) * (a + 1) <= lim) a++;
    while (a * a > lim) a--;
    out.push(a >= 3 ? Math.floor((a - 1) / 2) : 0);
  }
  console.log(out.join('\n'));
}

solve();
