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
    let l = 1;
    let r = n * n;
    let flag = 0;
    for (let i = 0; i < n; i++) {
      const row = new Array(n);
      for (let j = 0; j < n; j++) {
        row[j] = flag === 0 ? l++ : r--;
        flag ^= 1;
      }
      if (i % 2 === 1) row.reverse();
      print(row.join(' '));
    }
  }
}

solve();
printAll();
