const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readBigInt = () => BigInt(tokens[ptr++]);
const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const k = readInt();
    let best = null;
    for (let i = 0; i < k; i++) {
      const n = readBigInt();
      if ((k & 1) === 1) {
        const lowZero = (~n) & (n + 1n);
        if (lowZero <= n) {
          if (best === null || lowZero < best) {
            best = lowZero;
          }
        }
      }
    }
    if ((k & 1) === 0) {
      print(0);
    } else {
      print(best === null ? -1 : best.toString());
    }
  }
}

solve();
printAll();
