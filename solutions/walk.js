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
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const w = parseInt(tokens[ptr++], 10);
      const req = w + i;
      if (req > ans) ans = req;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
