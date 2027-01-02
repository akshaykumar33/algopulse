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
    let hasOne = false;
    for (let i = 0; i < n; i++) {
      if (a[i] === 1) {
        hasOne = true;
        break;
      }
    }
    if (!hasOne) {
      print('YES');
      continue;
    }
    a.sort((x, y) => x - y);
    let ok = true;
    for (let i = 1; i < n; i++) {
      if (a[i] - a[i - 1] === 1) {
        ok = false;
        break;
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
