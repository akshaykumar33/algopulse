const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readBigInt = () => BigInt(input[idx++]);
const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 998244353n;
const PHI = MOD - 1n;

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
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readBigInt();
    const m = readBigInt();
    const r = readBigInt();
    const c = readBigInt();
    const exp = (n * m - (n - r + 1n) * (m - c + 1n)) % PHI;
    print(modPow(2n, exp).toString());
  }
}

solve();
printAll();
