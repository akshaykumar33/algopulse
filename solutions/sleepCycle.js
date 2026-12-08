const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const l = parseInt(toks[ptr++], 10);
    let h = parseInt(toks[ptr++], 10);
    const s = toks[ptr++];
    let ok = false;
    let run = 0;
    for (let i = 0; i <= l; i++) {
      if (i < l && s[i] === '0') {
        run++;
      } else {
        if (run >= h) {
          ok = true;
          break;
        }
        if (2 * run > h) h = 2 * (h - run);
        run = 0;
      }
    }
    out.push(ok ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
