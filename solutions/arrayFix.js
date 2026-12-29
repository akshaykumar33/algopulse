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
    let prev = 0;
    let ok = true;
    for (let i = 0; i < n; i++) {
      const x = a[i];
      if (x >= 10) {
        const d1 = Math.floor(x / 10);
        const d2 = x % 10;
        if (d1 >= prev && d2 >= d1) {
          prev = d2;
          continue;
        }
      }
      if (x >= prev) {
        prev = x;
      } else {
        ok = false;
        break;
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
