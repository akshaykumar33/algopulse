const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);
const readBigInt = () => BigInt(input[idx++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function gcd(a, b) {
  while (b !== 0n) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Array(n);
    let mn = 0n;
    for (let i = 0; i < n; i++) {
      const v = readBigInt();
      a[i] = v;
      if (i === 0 || v < mn) mn = v;
    }
    let skipped = false;
    let g = 0n;
    for (let i = 0; i < n; i++) {
      if (a[i] === mn && !skipped) {
        skipped = true;
        continue;
      }
      if (a[i] % mn === 0n) {
        g = g === 0n ? a[i] : gcd(g, a[i]);
      }
    }
    print(g === mn ? 'Yes' : 'No');
  }
}

solve();
printAll();
