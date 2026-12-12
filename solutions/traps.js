const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const c = new Int32Array(n);
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const a = readInt();
      sum += a;
      c[i] = n - 1 - i - a;
    }
    c.sort();
    for (let j = 0; j < k; j++) {
      sum += c[j];
    }
    sum -= (k * (k - 1)) / 2;
    print(sum);
  }
}

solve();
printAll();
