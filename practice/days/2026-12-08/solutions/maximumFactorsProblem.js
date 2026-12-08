const fs = require('fs');
const MAXP = 32000;
const isC = new Uint8Array(MAXP + 1);
const primes = [];
for (let i = 2; i <= MAXP; i++) {
  if (!isC[i]) {
    primes.push(i);
    for (let j = i * i; j <= MAXP; j += i) isC[j] = 1;
  }
}
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  let n = +data[ptr++];
  let bestP = n;
  let bestE = 0;
  for (let i = 0; i < primes.length; i++) {
    const p = primes[i];
    if (p * p > n) break;
    if (n % p === 0) {
      let e = 0;
      while (n % p === 0) {
        n /= p;
        e++;
      }
      if (e > bestE) {
        bestE = e;
        bestP = p;
      }
    }
  }
  if (n > 1 && 1 > bestE) bestP = n;
  out.push(bestP);
}
console.log(out.join('\n'));
