const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const nextInt = () => parseInt(data[idx++], 10);
const nextBigInt = () => BigInt(data[idx++]);

const output = [];

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const h = nextBigInt();
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = nextBigInt();
    const diffs = new Array(n - 1);
    for (let i = 0; i < n - 1; i++) diffs[i] = a[i + 1] - a[i];
    let lo = 1n;
    let hi = h;
    while (lo < hi) {
      const mid = (lo + hi) / 2n;
      let dmg = mid;
      for (let i = 0; i < n - 1; i++) {
        dmg += diffs[i] < mid ? diffs[i] : mid;
        if (dmg >= h) break;
      }
      if (dmg >= h) hi = mid;
      else lo = mid + 1n;
    }
    output.push(lo.toString());
  }
}

solve();
console.log(output.join('\n'));
