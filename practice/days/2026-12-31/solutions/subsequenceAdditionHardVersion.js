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
    const c = readIntArray();
    c.sort((a, b) => a - b);
    if (c[0] !== 1) {
      print('NO');
      continue;
    }
    let sum = 1;
    let ok = true;
    for (let i = 1; i < n; i++) {
      if (c[i] > sum) {
        ok = false;
        break;
      }
      sum += c[i];
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
