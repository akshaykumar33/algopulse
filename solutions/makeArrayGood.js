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
    print(n);
    for (let i = 1; i <= n; i++) {
      const a = readInt();
      let p = 1;
      while (p < a) p *= 2;
      print(i + ' ' + (p - a));
    }
  }
}

solve();
printAll();
