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
    const n = readInt();
    let cur = 0;
    for (let i = 0; i < n; i++) {
      const a = readInt();
      cur = (Math.floor(cur / a) + 1) * a;
    }
    print(cur);
  }
}

solve();
printAll();
