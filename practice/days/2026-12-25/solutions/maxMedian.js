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
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    for (let i = 0; i < n; i++) b[i] = readInt();
    a.sort();
    b.sort();
    const k = (n + 1) >> 1;
    let ans = Infinity;
    for (let i = 0; i < k; i++) {
      const sum = a[n - k + i] + b[n - 1 - i];
      if (sum < ans) ans = sum;
    }
    print(ans);
  }
}

solve();
printAll();
