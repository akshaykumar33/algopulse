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
  const [n, m] = readIntArray();
  const x = readInt();
  const f = (k) => {
    const a = n - 2 * (k - 1), b = m - 2 * (k - 1);
    if (a <= 0 || b <= 0) return 0;
    return Math.ceil(a * b / 2);
  };
  print(f(x) - f(x + 1));
}

solve();
printAll();
