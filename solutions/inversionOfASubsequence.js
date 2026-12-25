const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Uint8Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    let c00 = 0;
    let c01 = 0;
    let c10 = 0;
    let c11 = 0;
    for (let i = 0; i < n; i++) {
      const b = readInt();
      if (a[i] === 0) {
        if (b === 0) c00++;
        else c01++;
      } else {
        if (b === 0) c10++;
        else c11++;
      }
    }
    if (c01 + c10 === 0) {
      print(0);
    } else if (c10 + c11 === 0) {
      print(-1);
    } else if ((c10 & 1) === 1) {
      print(1);
    } else if (c10 >= 2 || c00 >= 1) {
      print(2);
    } else {
      print(-1);
    }
  }
}

solve();
printAll();
