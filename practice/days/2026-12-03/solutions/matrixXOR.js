const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    const m = parseInt(toks[ptr++], 10);
    const k = parseInt(toks[ptr++], 10);
    const mn = n < m ? n : m;
    const tot = n + m;
    let ans = 0;
    for (let s = 2; s <= tot; s++) {
      const a = s - 1;
      const b = tot + 1 - s;
      let c = mn;
      if (a < c) c = a;
      if (b < c) c = b;
      if (c & 1) ans ^= k + s;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
