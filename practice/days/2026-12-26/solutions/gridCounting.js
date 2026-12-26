const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;
const nextInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 998244353n;
const MAXN = 200005;
const fact = new Array(MAXN);
const invFact = new Array(MAXN);

function modPow(base, exp) {
  let res = 1n;
  let b = base % MOD;
  let e = exp;
  while (e > 0n) {
    if (e & 1n) res = (res * b) % MOD;
    b = (b * b) % MOD;
    e >>= 1n;
  }
  return res;
}

fact[0] = 1n;
for (let i = 1; i < MAXN; i++) {
  fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
}
invFact[MAXN - 1] = modPow(fact[MAXN - 1], MOD - 2n);
for (let i = MAXN - 2; i >= 0; i--) {
  invFact[i] = (invFact[i + 1] * BigInt(i + 1)) % MOD;
}

function nCr(n, r) {
  if (r < 0 || r > n) return 0n;
  return (((fact[n] * invFact[r]) % MOD) * invFact[n - r]) % MOD;
}

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const a = new Int32Array(n + 1);
    let sum = 0;
    for (let i = 1; i <= n; i++) {
      a[i] = nextInt();
      sum += a[i];
    }
    if (sum !== n) {
      print(0);
      continue;
    }
    const m = (n + 1) >> 1;
    let ok = true;
    for (let i = m + 1; i <= n; i++) {
      if (a[i] !== 0) {
        ok = false;
        break;
      }
    }
    if (!ok) {
      print(0);
      continue;
    }
    let ans = 1n;
    let avail = 0;
    for (let r = m; r >= 1; r--) {
      if ((n & 1) && r === m) avail += 1;
      else avail += 2;
      if (a[r] > avail) {
        ans = 0n;
        break;
      }
      ans = (ans * nCr(avail, a[r])) % MOD;
      avail -= a[r];
    }
    if (avail !== 0) ans = 0n;
    print(ans.toString());
  }
}

solve();
printAll();
