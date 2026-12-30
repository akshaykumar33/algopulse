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
    const k = readInt();
    const b = new Array(n + 1);
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      b[i] = v;
      sum += v;
    }
    b[n] = (n * (n + 1)) / 2 - sum;
    const mod = n + 1;
    const shift = k % mod;
    const res = new Array(n);
    for (let i = 0; i < n; i++) {
      res[i] = b[(i - shift + mod) % mod];
    }
    print(res.join(' '));
  }
}

solve();
printAll();
