const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);
const readBigInt = () => BigInt(data[ptr++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const MAX = 1000000000000000000n;
  const supers = [1n];
  for (let p2 = 2n; p2 <= MAX; p2 <<= 1n) {
    let cur = p2;
    while (cur <= MAX) {
      supers.push(cur);
      cur *= 3n;
    }
  }
  supers.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));

  const lowerBound = (target) => {
    let lo = 0;
    let hi = supers.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (supers[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };

  const upperBound = (target) => {
    let lo = 0;
    let hi = supers.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (supers[mid] <= target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };

  const T = readInt();
  for (let t = 0; t < T; t++) {
    const l = readBigInt();
    const r = readBigInt();
    print(upperBound(r) - lowerBound(l));
  }
}

solve();
printAll();
