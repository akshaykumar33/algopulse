const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

const MOD = 1000000007n;
const INV5 = 400000003n;
const out = [];

function fib(n) {
  if (n === 0n) return [0n, 1n];
  const [a, b] = fib(n >> 1n);
  const c = (a * (((2n * b - a) % MOD + MOD) % MOD)) % MOD;
  const d = (a * a + b * b) % MOD;
  if ((n & 1n) === 0n) return [c, d];
  return [d, (c + d) % MOD];
}

function solve() {
  const T = Number(tokens[idx++]);
  for (let t = 0; t < T; t++) {
    const n = BigInt(tokens[idx++]);
    if (n <= 1n) {
      out.push('0');
      continue;
    }
    const [fn, fn1] = fib(n);
    const fnm1 = (fn1 - fn + MOD) % MOD;
    const fn2 = (fn + fn1) % MOD;
    const fn3 = (fn1 + fn2) % MOD;
    const fn4 = (fn2 + fn3) % MOD;
    const fn5 = (fn3 + fn4) % MOD;
    const fn6 = (fn4 + fn5) % MOD;
    const luc = (fn4 + fn6) % MOD;
    const num = (((n - 1n) % MOD) * luc - 4n * fnm1 % MOD + MOD) % MOD;
    out.push(((num * INV5) % MOD).toString());
  }
}

solve();
console.log(out.join('\n'));
