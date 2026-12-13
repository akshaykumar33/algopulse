const fs = require('fs');

function modPow(base, exp, mod) {
  let res = 1n;
  let b = base % mod;
  let e = exp;
  while (e > 0n) {
    if (e & 1n) res = (res * b) % mod;
    b = (b * b) % mod;
    e >>= 1n;
  }
  return res;
}

function solve() {
  const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  if (!tokens.length || !tokens[0]) return;
  const MOD = 1000000007n;
  const A = BigInt(tokens[0]) % MOD;
  const B = BigInt(tokens[1]) % MOD;
  const n = BigInt(tokens[2]);
  const x = BigInt(tokens[3]) % MOD;
  if (A === 1n) {
    const ans = (x + (n % MOD) * B) % MOD;
    console.log(ans.toString());
    return;
  }
  const an = modPow(A, n, MOD);
  const inv = modPow((A - 1n + MOD) % MOD, MOD - 2n, MOD);
  const geom = ((an - 1n + MOD) % MOD) * inv % MOD;
  const ans = (an * x + B * geom) % MOD;
  console.log(ans.toString());
}

solve();
