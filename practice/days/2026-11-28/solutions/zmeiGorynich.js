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
    const [n, x] = readIntArray();
    let mx = 0, best = 0;
    for (let i = 0; i < n; i++) {
      const [d, h] = readIntArray();
      mx = Math.max(mx, d);
      best = Math.max(best, d - h);
    }
    if (mx >= x) print(1);
    else if (best <= 0) print(-1);
    else print(1 + Math.ceil((x - mx) / best));
  }
}

solve();
printAll();
