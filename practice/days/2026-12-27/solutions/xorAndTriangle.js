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
    const x = readInt();
    if ((x & (x - 1)) === 0 || ((x + 1) & x) === 0) {
      print(-1);
    } else {
      const p = x & -x;
      const q = (~x) & (x + 1);
      print(p | q);
    }
  }
}

solve();
printAll();
