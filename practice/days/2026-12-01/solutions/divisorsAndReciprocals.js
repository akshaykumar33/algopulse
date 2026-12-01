const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function getPrimes(limit) {
  const isComp = new Uint8Array(limit + 1);
  const primes = [];
  for (let i = 2; i <= limit; i++) {
    if (!isComp[i]) {
      primes.push(i);
      for (let j = i * i; j <= limit; j += i) isComp[j] = 1;
    }
  }
  return primes;
}

function solve() {
  if (!tokens[0]) return;
  const primes = getPrimes(31623);
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const x = parseInt(tokens[ptr++], 10);
    const a = parseInt(tokens[ptr++], 10);
    const b = parseInt(tokens[ptr++], 10);
    if (x % a !== 0 || b > a) {
      out.push(-1);
      continue;
    }
    const n = (x / a) * b;
    let tmp = n;
    let sig = 1;
    for (let i = 0; i < primes.length; i++) {
      const p = primes[i];
      if (p * p > tmp) break;
      if (tmp % p === 0) {
        let term = 1;
        let pw = 1;
        while (tmp % p === 0) {
          tmp /= p;
          pw *= p;
          term += pw;
        }
        sig *= term;
        if (sig > x) break;
      }
    }
    if (tmp > 1 && sig <= x) sig *= (1 + tmp);
    out.push(sig === x ? n : -1);
  }
  console.log(out.join('\n'));
}

solve();
