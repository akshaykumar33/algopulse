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
    const d = readIntArray();
    const a = new Array(n);
    a[0] = d[0];
    let ok = true;
    for (let i = 1; i < n; i++) {
      if (d[i] !== 0 && a[i - 1] - d[i] >= 0) {
        ok = false;
        break;
      }
      a[i] = a[i - 1] + d[i];
    }
    print(ok ? a.join(' ') : -1);
  }
}

solve();
printAll();
