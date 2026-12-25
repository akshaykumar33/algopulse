const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(data[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000003;
const fact = new Int32Array(MOD);
const invFact = new Int32Array(MOD);

function modPow(base, exp) {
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

fact[0] = 1;
for (let i = 1; i < MOD; i++) fact[i] = (fact[i - 1] * i) % MOD;
invFact[MOD - 1] = modPow(fact[MOD - 1], MOD - 2);
for (let i = MOD - 2; i >= 0; i--) invFact[i] = (invFact[i + 1] * (i + 1)) % MOD;

function nCrSmall(n, r) {
  if (r < 0 || r > n) return 0;
  return (((fact[n] * invFact[r]) % MOD) * invFact[n - r]) % MOD;
}

function lucas(n, r) {
  let res = 1;
  let a = n;
  let b = r;
  while (a > 0 || b > 0) {
    const na = a % MOD;
    const nb = b % MOD;
    if (nb > na) return 0;
    res = (res * nCrSmall(na, nb)) % MOD;
    a = Math.floor(a / MOD);
    b = Math.floor(b / MOD);
  }
  return res;
}

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const l = readInt();
    const r = readInt();
    const k = r - l + 1;
    let ans = lucas(n + k, n) - 1;
    if (ans < 0) ans += MOD;
    print(ans);
  }
}

solve();
printAll();
