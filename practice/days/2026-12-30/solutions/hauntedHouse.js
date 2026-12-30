const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);
const readStr = () => input[inputIndex++];

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const s = readStr();
    const res = new Array(n);
    let zeros = 0;
    let cost = 0;
    for (let i = 0; i < n; i++) {
      const idx = n - 1 - i;
      if (s[idx] === '0') {
        cost += i - zeros;
        res[zeros] = cost;
        zeros++;
      }
    }
    for (let i = zeros; i < n; i++) res[i] = -1;
    print(res.join(' '));
  }
}

solve();
printAll();
