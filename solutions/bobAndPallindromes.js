const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);
const readBigInt = () => BigInt(data[ptr++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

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
  const r = modPow(26n, MOD - 2n);
  const invOneMinusR = modPow((1n - r + MOD) % MOD, MOD - 2n);
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readBigInt();
    const m = n / 2n;
    let ans = 1n;
    if (n % 2n === 1n) {
      const sum = (r * ((1n - modPow(r, m) + MOD) % MOD) % MOD) * invOneMinusR % MOD;
      ans = (ans + 2n * sum) % MOD;
    } else {
      const sum = (r * ((1n - modPow(r, m - 1n) + MOD) % MOD) % MOD) * invOneMinusR % MOD;
      ans = (ans + 2n * sum + modPow(r, m)) % MOD;
    }
    print(ans.toString());
  }
}

solve();
printAll();
