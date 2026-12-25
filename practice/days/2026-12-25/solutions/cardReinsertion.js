const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function ctz(x) {
  let c = 0;
  while ((x & 1) === 0) {
    c++;
    x >>= 1;
  }
  return c;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    if (n <= 20 && k >= (1 << (n - 1))) {
      print(-1);
      continue;
    }
    const arr = new Int32Array(n);
    for (let i = 0; i < n; i++) arr[i] = i + 1;
    for (let step = 1; step <= k; step++) {
      const idx = 1 + ctz(step);
      const val = arr[idx];
      for (let j = idx; j > 0; j--) {
        arr[j] = arr[j - 1];
      }
      arr[0] = val;
    }
    const res = new Array(n);
    for (let i = 0; i < n; i++) res[i] = arr[i];
    print(res.join(' '));
  }
}

solve();
printAll();
