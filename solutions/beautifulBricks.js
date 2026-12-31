const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const readInt = () => parseInt(data[ptr++], 10);

const MOD = 1000000007n;
const MAXK = 1005;

const fact = new Array(MAXK);
const invFact = new Array(MAXK);
const inv = new Array(MAXK);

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
for (let i = 1; i < MAXK; i++) {
  fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
}
invFact[MAXK - 1] = modPow(fact[MAXK - 1], MOD - 2n);
for (let i = MAXK - 2; i >= 0; i--) {
  invFact[i] = (invFact[i + 1] * BigInt(i + 1)) % MOD;
}
inv[1] = 1n;
for (let i = 2; i < MAXK; i++) {
  inv[i] = (invFact[i] * fact[i - 1]) % MOD;
}

const output = [];

function solve() {
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const N = readInt();
    const K = readInt();
    const limit = Math.min(K, N - K + 1);
    if (limit <= 0) {
      output.push(0);
      continue;
    }
    let ans = 0n;
    let cTop = 1n;
    let pow2 = 1n;
    const base = BigInt(N - K + 1);
    for (let r = 1; r <= limit; r++) {
      cTop = (cTop * (base - BigInt(r - 1))) % MOD;
      cTop = (cTop * inv[r]) % MOD;
      pow2 = (pow2 * 2n) % MOD;
      const cK = (((fact[K - 1] * invFact[r - 1]) % MOD) * invFact[K - r]) % MOD;
      const term = (((cTop * cK) % MOD) * pow2) % MOD;
      ans = (ans + term) % MOD;
    }
    output.push(ans.toString());
  }
  console.log(output.join('\n'));
}

solve();
