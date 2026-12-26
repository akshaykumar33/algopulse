const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);
const readBigInt = () => BigInt(data[ptr++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 998244353n;
const pow2 = [1n];
for (let i = 1; i <= 62; i++) pow2.push(pow2[i - 1] * 2n);
const vArr = pow2.map((p) => p - 1n);

function solveM(M) {
  let ans = -1n;
  let acc = 0n;
  let cur = M;
  let x = 61;
  while (cur > 0n) {
    while (x > 1 && vArr[x - 1] >= cur) x--;
    const opt1 = acc + (vArr[x] << 1n) + BigInt(x + 2);
    if (ans === -1n || opt1 < ans) ans = opt1;
    if (x === 1) break;
    const v = vArr[x - 1];
    acc += (v << 1n) + BigInt(x + 1);
    cur -= v;
  }
  return ans;
}

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const l = readBigInt();
    const r = readBigInt();
    let total = 0n;
    let n = l;
    if (n === 0n) {
      n = 1n;
    }
    if (n === 1n && n <= r) {
      total += 1n;
      n = 2n;
    }
    if (n <= r) {
      if ((n & 1n) === 1n) {
        const M = n >> 1n;
        total += solveM(M) - n;
        n += 1n;
      }
      while (n + 1n <= r) {
        const M = n >> 1n;
        const sm = solveM(M);
        total += (sm << 1n) - (n << 1n) - 1n;
        n += 2n;
      }
      if (n === r) {
        const M = n >> 1n;
        total += solveM(M) - n;
      }
    }
    print((total % MOD).toString());
  }
}

solve();
printAll();
