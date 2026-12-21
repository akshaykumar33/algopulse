'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const nextInt = () => Number(data[ptr++]);

const MOD = 1000000007n;
const INV3 = 333333336n;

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
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const m = nextInt();
    const sum = n + m;
    const p2 = modPow(2n, BigInt(sum));
    let c = ((n - m) % 3 === 0) ? 2n : -1n;
    if ((sum & 1) === 1) c = -c;
    let total = ((p2 + c + MOD) % MOD) * INV3 % MOD;
    total = (total - 1n + MOD) % MOD;
    out.push(total.toString());
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
