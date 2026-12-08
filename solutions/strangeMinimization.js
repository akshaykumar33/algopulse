const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const LIM = 1000000;
  const isComp = new Uint8Array(LIM + 1);
  const primes = [];
  for (let i = 2; i <= LIM; i++) {
    if (!isComp[i]) {
      primes.push(i);
      if (i * i <= LIM) {
        for (let j = i * i; j <= LIM; j += i) isComp[j] = 1;
      }
    }
  }
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    let spf = n;
    for (let i = 0; i < primes.length; i++) {
      const p = primes[i];
      if (p * p > n) break;
      if (n % p === 0) {
        spf = p;
        break;
      }
    }
    out.push(n + n / spf);
  }
  console.log(out.join('\n'));
}

solve();
