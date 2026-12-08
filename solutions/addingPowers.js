const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const k = BigInt(toks[ptr++]);
    const used = new Set();
    let ok = true;
    for (let i = 0; i < n; i++) {
      let x = BigInt(toks[ptr++]);
      if (!ok) continue;
      let pos = 0;
      while (x > 0n) {
        const rem = x % k;
        if (rem > 1n || (rem === 1n && used.has(pos))) {
          ok = false;
          break;
        }
        if (rem === 1n) used.add(pos);
        x /= k;
        pos++;
      }
    }
    out.push(ok ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
