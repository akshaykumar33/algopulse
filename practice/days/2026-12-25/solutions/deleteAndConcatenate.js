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
    const c = readInt();
    const a = new Float64Array(n);
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      a[i] = v;
      sum += v;
    }
    a.sort();
    const half = n >> 1;
    let bonus = 0;
    for (let i = 0; i < half; i++) {
      if (a[i] < c) bonus += c - a[i];
      else break;
    }
    print(sum - n * c + bonus);
  }
}

solve();
printAll();
