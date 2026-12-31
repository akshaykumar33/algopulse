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
    const b = readIntArray();
    let l = 0;
    while (l < n && a[l] === b[l]) l++;
    let r = n - 1;
    while (r >= 0 && a[r] === b[r]) r--;
    while (l > 0 && b[l - 1] <= b[l]) l--;
    while (r + 1 < n && b[r + 1] >= b[r]) r++;
    print(`${l + 1} ${r + 1}`);
  }
}

solve();
printAll();
