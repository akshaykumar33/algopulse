const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let inputIndex = 0;
const readLine = () => input[inputIndex++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const c = [];
    for (let i = 0; i < n; i++) {
      const row = readIntArray();
      let k = 0;
      while (k < n && row[n - 1 - k] === 1) k++;
      c.push(k);
    }
    c.sort((x, y) => x - y);
    let ans = 0;
    for (const v of c) if (v >= ans) ans++;
    print(Math.min(ans, n));
  }
}

solve();
printAll();
