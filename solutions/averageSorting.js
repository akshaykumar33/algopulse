const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    let prev = parseInt(toks[ptr++], 10);
    let ok = false;
    for (let i = 1; i < n; i++) {
      const v = parseInt(toks[ptr++], 10);
      if (v > prev) ok = true;
      prev = v;
    }
    out.push(ok ? 'Yes' : 'No');
  }
  console.log(out.join('\n'));
}

solve();
