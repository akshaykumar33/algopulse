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
    const k = input[idx++];
    const m = n - 1;
    const res = new Array(n);
    for (let j = 0; j < n; j++) {
      res[j] = (j & m) === j ? k : '0';
    }
    print(res.join(' '));
  }
}

solve();
printAll();
