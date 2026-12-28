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
    let maxOdd = -1;
    const evens = [];
    for (let i = 0; i < n; i++) {
      if ((a[i] & 1) === 1) {
        if (a[i] > maxOdd) maxOdd = a[i];
      } else {
        evens.push(a[i]);
      }
    }
    if (maxOdd === -1 || evens.length === 0) {
      print(0);
      continue;
    }
    evens.sort((x, y) => x - y);
    let cur = maxOdd;
    let extra = 0;
    for (let i = 0; i < evens.length; i++) {
      if (cur > evens[i]) {
        cur += evens[i];
      } else {
        extra = 1;
        break;
      }
    }
    print(evens.length + extra);
  }
}

solve();
printAll();
