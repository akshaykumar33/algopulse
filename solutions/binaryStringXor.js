const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const k = parseInt(toks[ptr++], 10);
    const s = toks[ptr++];
    let tot = 0;
    for (let i = 0; i < n; i++) tot ^= s.charCodeAt(i) - 48;
    let ok = false;
    if (tot === 0) {
      let blocks = 0;
      let cur = 0;
      for (let i = 0; i < n; i++) {
        cur ^= s.charCodeAt(i) - 48;
        if (cur === 0) {
          blocks++;
          cur = 0;
        }
      }
      if (blocks >= k) ok = true;
    }
    if (!ok && tot === (k & 1)) {
      let blocks = 0;
      let cur = 0;
      for (let i = 0; i < n; i++) {
        cur ^= s.charCodeAt(i) - 48;
        if (cur === 1) {
          blocks++;
          cur = 0;
        }
      }
      if (blocks >= k) ok = true;
    }
    out.push(ok ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
