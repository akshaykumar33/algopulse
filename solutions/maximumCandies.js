const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const x = readInt();
    const y = readInt();
    if (n === 1 && m === 1) {
      print(x);
      continue;
    }
    const a = x < y ? x : y;
    const b = x < y - a ? x : y - a;
    const tot = n * m;
    const w = tot >> 1;
    const blk = tot - w;
    print(blk * a + w * b);
  }
}

solve();
printAll();
