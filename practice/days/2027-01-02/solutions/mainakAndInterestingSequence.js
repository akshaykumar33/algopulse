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
    const [n, m] = readIntArray();
    if (m < n || (n % 2 === 0 && m % 2 === 1)) {
      print('No');
      continue;
    }
    print('Yes');
    if (n % 2 === 1) {
      const res = new Array(n).fill(1);
      res[n - 1] = m - (n - 1);
      print(res.join(' '));
    } else {
      const res = new Array(n).fill(1);
      const half = (m - (n - 2)) / 2;
      res[n - 2] = half;
      res[n - 1] = half;
      print(res.join(' '));
    }
  }
}

solve();
printAll();
