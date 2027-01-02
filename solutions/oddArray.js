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
    const res = new Array(n);
    for (let i = 1; i <= n; i++) {
      let x = i;
      let c = 1;
      while ((x & 1) === 0) {
        x >>= 1;
        c++;
      }
      res[i - 1] = c;
    }
    print(res.join(' '));
  }
}

solve();
printAll();
