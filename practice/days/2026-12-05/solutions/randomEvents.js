const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const m = parseInt(toks[ptr++], 10);
    let req = 0;
    for (let i = 1; i <= n; i++) {
      if (parseInt(toks[ptr++], 10) !== i) req = i;
    }
    let failProb = 1;
    for (let i = 0; i < m; i++) {
      const r = parseInt(toks[ptr++], 10);
      const p = parseFloat(toks[ptr++]);
      if (r >= req) failProb *= 1 - p;
    }
    out.push((req === 0 ? 1 : 1 - failProb).toFixed(6));
  }
  console.log(out.join('\n'));
}

solve();
