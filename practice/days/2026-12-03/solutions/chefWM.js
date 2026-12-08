const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(toks[ptr++], 10);
    let m = parseInt(toks[ptr++], 10);
    let p = 0;
    for (let d = 2; d * d <= m; d++) {
      if (m % d === 0) {
        p++;
        while (m % d === 0) m = Math.floor(m / d);
      }
    }
    if (m > 1) p++;
    let ans = 0;
    for (let c = p; c >= 1; c--) {
      if (n % c === 0) {
        ans = c;
        break;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
