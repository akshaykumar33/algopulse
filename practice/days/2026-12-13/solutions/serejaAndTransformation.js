const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

const MOD = 1000000007n;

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
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = BigInt(tokens[ptr++]);
    const m = BigInt(tokens[ptr++]);
    const q = BigInt(tokens[ptr++]);
    ptr++;
    if (q >= m) {
      out.push('0');
    } else if (q === 0n) {
      out.push((m % MOD).toString());
    } else {
      let ways = modPow(q + 1n, n) - 2n * modPow(q, n) + modPow(q - 1n, n);
      ways = ((ways % MOD) + MOD) % MOD;
      const ans = (((m - q) % MOD) * ways) % MOD;
      out.push(ans.toString());
    }
  }
  console.log(out.join('\n'));
}

solve();
