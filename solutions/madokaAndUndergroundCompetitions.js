const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\r?\n/);
let idx = 0;

const readLine = () => input[idx++];
const readInt = () => parseInt(readLine(), 10);
const readIntArray = () => readLine().trim().split(/\s+/).map(Number);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const [n, k, r, c] = readIntArray();
    const target = (r + c) % k;
    for (let i = 1; i <= n; i++) {
      let row = '';
      for (let j = 1; j <= n; j++) {
        row += (i + j) % k === target ? 'X' : '.';
      }
      print(row);
    }
  }
}

solve();
printAll();
