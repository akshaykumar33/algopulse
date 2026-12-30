const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);
const readIntArray = (len) => {
  const arr = new Array(len);
  for (let i = 0; i < len; i++) arr[i] = parseInt(input[inputIndex++], 10);
  return arr;
};

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const gcd = (a, b) => {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
};

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const a = readIntArray(n);
    if (n === 1) {
      print(a[0]);
      continue;
    }
    if (m === 1) {
      print(0);
      continue;
    }
    let sum = 0;
    for (let i = 0; i < n; i++) sum += a[i];
    const g = gcd(n - 1, m);
    const maxSum = n * (m - 1);
    const diff = ((maxSum - sum) % g + g) % g;
    print(maxSum - diff);
  }
}

solve();
printAll();
