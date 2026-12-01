const fs = require('fs');
const data = fs.readFileSync(0);
let pos = 0;
const nextInt = () => {
  while (pos < data.length && data[pos] <= 32) pos++;
  let x = 0;
  while (pos < data.length && data[pos] > 32) x = x * 10 + (data[pos++] - 48);
  return x;
};

const MOD = 998244353n;
const MAXM = 100;
const mu = new Int8Array(MAXM + 1).fill(0);
const primes = [];
const isComp = new Uint8Array(MAXM + 1);
mu[1] = 1;
for (let i = 2; i <= MAXM; i++) {
  if (!isComp[i]) { primes.push(i); mu[i] = -1; }
  for (let j = 0; j < primes.length; j++) {
    const p = primes[j];
    if (i * p > MAXM) break;
    isComp[i * p] = 1;
    if (i % p === 0) { mu[i * p] = 0; break; }
    mu[i * p] = -mu[i];
  }
}

const gcd = (a, b) => { while (b) { const t = b; b = a % b; a = t; } return a; };

function modPow(a, e) {
  let r = 1n, b = BigInt(a);
  let exp = e;
  while (exp > 0) {
    if (exp & 1) r = (r * b) % MOD;
    b = (b * b) % MOD;
    exp >>= 1;
  }
  return r;
}

function solve() {
  if (!data.length) return;
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt(), m = nextInt();
    const pwN = new Array(m + 1);
    const pwN2 = new Array(m + 1);
    for (let c = 0; c <= m; c++) {
      pwN[c] = modPow(c, n);
      pwN2[c] = modPow(c, n - 2);
    }
    let badAll = 0n;
    for (let d = 2; d <= m; d++) {
      if (mu[d] === 0) continue;
      const term = pwN[Math.floor(m / d)];
      badAll = (badAll + BigInt(-mu[d]) * term) % MOD;
    }
    let both = 0n;
    for (let d = 2; d <= m; d++) {
      if (mu[d] === 0) continue;
      const cd = BigInt(Math.floor(m / d));
      for (let e = 2; e <= m; e++) {
        if (mu[e] === 0) continue;
        const l = (d / gcd(d, e)) * e;
        if (l > m) continue;
        const sign = BigInt(mu[d] * mu[e]);
        const ce = BigInt(Math.floor(m / e));
        const cl = pwN2[Math.floor(m / l)];
        both = (both + sign * cd % MOD * ce % MOD * cl) % MOD;
      }
    }
    let ans = ((both - badAll) % MOD + MOD) % MOD;
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
