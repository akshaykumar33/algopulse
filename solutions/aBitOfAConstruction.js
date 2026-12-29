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
    const [n, k] = readIntArray();
    if (n === 1) {
      print(k);
      continue;
    }
    let p = 1;
    while (p * 2 - 1 <= k) p *= 2;
    const first = p - 1;
    const res = new Int32Array(n);
    res[0] = first;
    res[1] = k - first;
    print(res.join(' '));
  }
}

solve();
printAll();
