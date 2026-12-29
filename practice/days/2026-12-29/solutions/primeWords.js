const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 531169;
const fact = new Int32Array(MOD);
const invFact = new Int32Array(MOD);

function powMod(base, exp) {
  let res = 1;
  let b = base % MOD;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = (res * b) % MOD;
    b = (b * b) % MOD;
    e >>= 1;
  }
  return res;
}

function init() {
  fact[0] = 1;
  for (let i = 1; i < MOD; i++) {
    fact[i] = (fact[i - 1] * i) % MOD;
  }
  invFact[MOD - 1] = powMod(fact[MOD - 1], MOD - 2);
  for (let i = MOD - 2; i >= 0; i--) {
    invFact[i] = (invFact[i + 1] * (i + 1)) % MOD;
  }
}

function nCrSmall(n, r) {
  if (r < 0 || r > n) return 0;
  return (((fact[n] * invFact[r]) % MOD) * invFact[n - r]) % MOD;
}

function lucas(n, r) {
  let res = 1;
  while (n > 0 || r > 0) {
    const ni = n % MOD;
    const ri = r % MOD;
    if (ri > ni) return 0;
    res = (res * nCrSmall(ni, ri)) % MOD;
    n = Math.floor(n / MOD);
    r = Math.floor(r / MOD);
  }
  return res;
}

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function distinctPrimes(x) {
  const ps = [];
  for (let p = 2; p * p <= x; p++) {
    if (x % p === 0) {
      ps.push(p);
      while (x % p === 0) x = Math.floor(x / p);
    }
  }
  if (x > 1) ps.push(x);
  return ps;
}

function solve() {
  if (data.length === 0 || data[0] === '') return;
  init();
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const a = readInt();
    const b = readInt();
    const g = gcd(a, b);
    const ps = distinctPrimes(g);
    const m = ps.length;
    const total = 1 << m;
    let ans = 0;
    for (let mask = 0; mask < total; mask++) {
      let d = 1;
      let bits = 0;
      for (let i = 0; i < m; i++) {
        if (mask & (1 << i)) {
          d *= ps[i];
          bits++;
        }
      }
      const term = lucas((a + b) / d, a / d);
      if (bits & 1) {
        ans -= term;
        if (ans < 0) ans += MOD;
      } else {
        ans += term;
        if (ans >= MOD) ans -= MOD;
      }
    }
    print(ans);
  }
}

solve();
printAll();
