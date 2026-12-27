const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function readInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < len && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  const pool = new Int32Array(50005);
  for (let t = 0; t < T; t++) {
    const n = readInt();
    for (let i = 0; i < n; i++) pool[i] = readInt();
    const arr = pool.subarray(0, n);
    arr.sort();
    let maxFreq = 1;
    let cur = 1;
    for (let i = 1; i < n; i++) {
      if (arr[i] === arr[i - 1]) {
        cur++;
        if (cur > maxFreq) maxFreq = cur;
      } else {
        cur = 1;
      }
    }
    const half = (n + 1) >> 1;
    print(maxFreq > half ? maxFreq : half);
  }
}

solve();
printAll();
