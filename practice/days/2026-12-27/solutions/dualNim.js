const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    let x = 0;
    for (let i = 0; i < n; i++) {
      x ^= readInt();
    }
    if (x === 0 || (n & 1) === 0) {
      print('First');
    } else {
      print('Second');
    }
  }
}

solve();
printAll();
