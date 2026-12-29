const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;

const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000007n;

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const [n, k] = readIntArray();
    const a = readIntArray();
    let total = 0;
    let cur = 0;
    let best = 0;
    for (let i = 0; i < n; i++) {
      const x = a[i];
      total += x;
      cur += x;
      if (cur > best) best = cur;
      if (cur < 0) cur = 0;
    }
    let pow2 = 1n;
    let base = 2n;
    let exp = k;
    while (exp > 0) {
      if (exp & 1) pow2 = (pow2 * base) % MOD;
      base = (base * base) % MOD;
      exp >>= 1;
    }
    const add = (BigInt(best) % MOD) * ((pow2 - 1n + MOD) % MOD) % MOD;
    const tot = ((BigInt(total) % MOD) + MOD) % MOD;
    print(((tot + add) % MOD).toString());
  }
}

solve();
printAll();
