const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);
const readBigInt = () => BigInt(data[ptr++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function stepsToZero(n) {
  let steps = 0n;
  let cur = n;
  let p = 1n;
  while (p * 10n <= cur) p *= 10n;
  while (cur > 0n) {
    while (p > cur) p /= 10n;
    const lead = cur / p;
    const base = lead * p;
    const cnt = (cur - base) / lead + 1n;
    steps += cnt;
    cur -= cnt * lead;
  }
  return steps;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const k = readBigInt();
    const target = k - 1n;
    let lo = 1n;
    let hi = 100000000000000n;
    while (lo < hi) {
      const mid = (lo + hi + 1n) >> 1n;
      if (stepsToZero(mid) <= target) lo = mid;
      else hi = mid - 1n;
    }
    print(lo.toString());
  }
}

solve();
printAll();
