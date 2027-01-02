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
    const [l, r, x] = readIntArray();
    const [a, b] = readIntArray();
    if (a === b) {
      print(0);
    } else if (Math.abs(a - b) >= x) {
      print(1);
    } else if ((a - l >= x && b - l >= x) || (r - a >= x && r - b >= x)) {
      print(2);
    } else if ((a - l >= x && r - b >= x) || (r - a >= x && b - l >= x)) {
      print(3);
    } else {
      print(-1);
    }
  }
}

solve();
printAll();
