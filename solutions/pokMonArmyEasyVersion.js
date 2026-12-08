const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    ptr++;
    let ans = 0;
    let prev = parseInt(toks[ptr++], 10);
    for (let i = 1; i < n; i++) {
      const cur = parseInt(toks[ptr++], 10);
      if (prev > cur) ans += prev - cur;
      prev = cur;
    }
    ans += prev;
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
