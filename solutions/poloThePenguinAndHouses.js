const fs = require('fs');

const MOD = 1000000007n;

function modPow(base, exp) {
  let res = 1n;
  let b = base % MOD;
  let e = exp;
  while (e > 0n) {
    if ((e & 1n) === 1n) res = (res * b) % MOD;
    b = (b * b) % MOD;
    e >>= 1n;
  }
  return res;
}

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  let ptr = 0;
  const n = BigInt(tokens[ptr++]);
  const k = BigInt(tokens[ptr++]);
  const ans = (modPow(k, k - 1n) * modPow(n - k, n - k)) % MOD;
  console.log(ans.toString());
}

solve();
