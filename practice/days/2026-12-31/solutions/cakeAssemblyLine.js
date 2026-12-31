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
    const w = readInt();
    const h = readInt();
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    let lo = -Infinity;
    let hi = Infinity;
    const slack = w - h;
    for (let i = 0; i < n; i++) {
      const b = readInt();
      const diff = b - a[i];
      if (diff - slack > lo) lo = diff - slack;
      if (diff + slack < hi) hi = diff + slack;
    }
    print(lo <= hi ? 'YES' : 'NO');
  }
}

solve();
printAll();
