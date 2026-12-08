const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const MOD = 1000000007n;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = BigInt(toks[ptr++]);
    if (n === 1n) {
      out.push('1');
      continue;
    }
    if (n === 2n) {
      out.push('2');
      continue;
    }
    let p = 1n;
    while (p * 2n <= n) p *= 2n;
    if (p === n) {
      out.push(((2n * n - 1n) % MOD).toString());
    } else {
      out.push(((p * 2n) % MOD).toString());
    }
  }
  console.log(out.join('\n'));
}

solve();
