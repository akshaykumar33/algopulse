const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const a = parseInt(toks[ptr++], 10);
    const b = parseInt(toks[ptr++], 10);
    const c = parseInt(toks[ptr++], 10);
    const divs = [];
    for (let d = 1; d * d <= n; d++) {
      if (n % d === 0) {
        divs.push(d);
        if (d * d !== n) divs.push(n / d);
      }
    }
    let ans = 0;
    for (let i = 0; i < divs.length; i++) {
      const x = divs[i];
      if (x > a) continue;
      const rem = n / x;
      for (let j = 0; j < divs.length; j++) {
        const y = divs[j];
        if (y > b || rem % y !== 0) continue;
        const z = rem / y;
        if (z <= c) ans++;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
