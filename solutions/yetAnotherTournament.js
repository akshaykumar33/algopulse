const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let tc = 0; tc < T; tc++) {
    const n = readInt();
    const m = readInt();
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const v = readInt();
      a[i] = v;
      b[i] = v;
    }
    b.sort();
    let sum = 0;
    let w = 0;
    while (w < n && sum + b[w] <= m) {
      sum += b[w];
      w++;
    }
    if (w === n) {
      print(1);
    } else if (w === 0) {
      print(n + 1);
    } else if (a[w] <= b[w - 1] || sum - b[w - 1] + a[w] <= m) {
      print(n - w);
    } else {
      print(n + 1 - w);
    }
  }
}

solve();
printAll();
