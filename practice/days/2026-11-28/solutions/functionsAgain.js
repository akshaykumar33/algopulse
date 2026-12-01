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
  let ans = -Infinity, p = 0, q = 0;
  for (let i = 0; i + 1 < n; i++) {
    const d = Math.abs(a[i] - a[i + 1]);
    const s = i % 2 === 0 ? d : -d;
    p = Math.max(p + s, s);
    q = Math.max(q - s, -s);
    ans = Math.max(ans, p, q);
  }
  print(ans);
}

solve();
printAll();
