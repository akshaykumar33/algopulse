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
    const [x, y] = readIntArray();
    const len = 2 * (x - y);
    const arr = new Array(len);
    let idx = 0;
    for (let v = y; v <= x; v++) arr[idx++] = v;
    for (let v = x - 1; v > y; v--) arr[idx++] = v;
    print(len);
    print(arr.join(' '));
  }
}

solve();
printAll();
