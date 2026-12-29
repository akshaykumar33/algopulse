const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const a = readInt();
    const b = readInt();
    const l = readInt();
    const seen = new Set();
    for (let pa = 1; pa <= l; pa *= a) {
      if (l % pa !== 0) break;
      const rem = l / pa;
      for (let pb = 1; pb <= rem; pb *= b) {
        if (rem % pb !== 0) break;
        seen.add(rem / pb);
      }
    }
    print(seen.size);
  }
}

solve();
printAll();
