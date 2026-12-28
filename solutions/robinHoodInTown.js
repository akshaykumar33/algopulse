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
    const a = readIntArray();
    if (n <= 2) {
      print(-1);
      continue;
    }
    let sum = 0;
    for (let i = 0; i < n; i++) sum += a[i];
    a.sort((x, y) => x - y);
    const need = Math.floor(n / 2);
    const v = a[need];
    const x = 2 * n * v - sum + 1;
    print(x > 0 ? x : 0);
  }
}

solve();
printAll();
