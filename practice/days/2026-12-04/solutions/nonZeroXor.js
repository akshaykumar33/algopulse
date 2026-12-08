const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const seen = new Set([0]);
    let pref = 0;
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const v = parseInt(toks[ptr++], 10);
      pref ^= v;
      if (seen.has(pref)) {
        ans++;
        seen.clear();
        seen.add(0);
        pref = 0;
      } else {
        seen.add(pref);
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
