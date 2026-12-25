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
    const x1 = readInt();
    const x2 = readInt();
    const k = readInt();
    if (n <= 3) {
      print(1);
    } else {
      const diff = Math.abs(x1 - x2);
      const d = Math.min(diff, n - diff);
      print(d + k);
    }
  }
}

solve();
printAll();
