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
    const p = readIntArray();
    let pos = -1;
    for (let i = 0; i < n; i++) {
      if (p[i] === x) {
        pos = i + 1;
        break;
      }
    }
    let l = 1;
    let r = n + 1;
    while (r - l > 1) {
      const m = (l + r) >> 1;
      if (p[m - 1] <= x) l = m;
      else r = m;
    }
    if (l === pos) {
      print(0);
    } else {
      print(1);
      print(l + ' ' + pos);
    }
  }
}

solve();
printAll();
