const fs = require('fs');
const buf = fs.readFileSync(0);
const bufLen = buf.length;
let pos = 0;

function readInt() {
  while (pos < bufLen && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < bufLen && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (bufLen === 0) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    let sum = 0;
    let firstOne = -1;
    let lastOne = -1;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      sum += v;
      if (v === 1) {
        if (firstOne === -1) firstOne = i;
        lastOne = i;
      }
    }
    if (firstOne === -1) {
      print(n);
    } else {
      const leftTwos = firstOne;
      const rightTwos = n - 1 - lastOne;
      const d = leftTwos < rightTwos ? leftTwos : rightTwos;
      print(sum - d);
    }
  }
}

solve();
printAll();
