const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const nextInt = () => parseInt(input[idx++], 10);
const nextBigInt = () => BigInt(input[idx++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const c = nextBigInt();
    const nBig = BigInt(n);
    let s1 = 0n;
    let s2 = 0n;
    for (let i = 0; i < n; i++) {
      const x = nextBigInt();
      s1 += x;
      s2 += x * x;
    }
    const target = (c - s2) / 4n;
    let lo = 1n;
    let hi = 1000000000n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1n;
      const val = nBig * mid * mid + s1 * mid;
      if (val < target) {
        lo = mid + 1n;
      } else {
        hi = mid;
      }
    }
    print(lo.toString());
  }
}

solve();
printAll();
