const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  let r = 0;
  let c = 0;
  let g = 0;
  for (let i = 0; i < n; i++) {
    const a = parseInt(toks[ptr++], 10);
    const nr = Math.min(r, c, g) + 1;
    const nc = (a === 1 || a === 3) ? Math.min(r, g) : 1e9;
    const ng = (a === 2 || a === 3) ? Math.min(r, c) : 1e9;
    r = nr;
    c = nc;
    g = ng;
  }
  console.log(Math.min(r, c, g));
}

solve();
