const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);
const readBigInt = () => BigInt(input[ptr++]);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n + 1);
    let prevB = 0n;
    let nextVal = 0;
    const res = new Array(n);
    for (let i = 1; i <= n; i++) {
      const b = readBigInt();
      const d = Number(b - prevB);
      prevB = b;
      const last = i - d;
      if (last === 0) {
        nextVal++;
        a[i] = nextVal;
      } else {
        a[i] = a[last];
      }
      res[i - 1] = a[i];
    }
    print(res.join(' '));
  }
}

solve();
printAll();
