const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 998244353n;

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

function solve() {
  if (tokens[0] === '') return;
  const n = readInt();
  const m = readInt();
  if (n === 2) {
    print(0);
    return;
  }
  const fact = new Array(m + 1);
  fact[0] = 1n;
  for (let i = 1; i <= m; i++) {
    fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
  }
  const invFact = new Array(m + 1);
  invFact[m] = modPow(fact[m], MOD - 2n);
  for (let i = m; i >= 1; i--) {
    invFact[i - 1] = (invFact[i] * BigInt(i)) % MOD;
  }
  const comb = (fact[m] * invFact[n - 1] % MOD) * invFact[m - n + 1] % MOD;
  const ans = (comb * BigInt(n - 2) % MOD) * modPow(2n, BigInt(n - 3)) % MOD;
  print(ans.toString());
}

solve();
printAll();
