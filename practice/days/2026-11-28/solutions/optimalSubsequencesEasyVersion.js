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
  const n = readInt();
  const a = readIntArray();
  const m = readInt();
  const ord = [];
  for (let i = 0; i < n; i++) ord.push(i);
  ord.sort((x, y) => a[y] - a[x] || x - y);
  for (let j = 0; j < m; j++) {
    const [k, pos] = readIntArray();
    const sel = ord.slice(0, k).sort((x, y) => x - y);
    print(a[sel[pos - 1]]);
  }
}

solve();
printAll();
