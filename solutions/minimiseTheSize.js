const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);
const readBigInt = () => BigInt(data[ptr++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const c = readBigInt();
    if (c === 0n) {
      print(2);
      print('1 1');
      continue;
    }
    let msb = 0;
    let tmp = c;
    while (tmp > 1n) {
      tmp >>= 1n;
      msb++;
    }
    const res = [];
    let flipped = 0n;
    for (let b = msb; b >= 0; b--) {
      const bit = (c >> BigInt(b)) & 1n;
      if (bit !== flipped) {
        res.push(((1n << BigInt(b + 1)) - 1n).toString());
        flipped ^= 1n;
      }
    }
    print(res.length);
    print(res.join(' '));
  }
}

solve();
printAll();
