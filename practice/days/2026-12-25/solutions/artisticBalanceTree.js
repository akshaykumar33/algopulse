const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const odd = [];
    const even = [];
    let total = 0;
    for (let i = 1; i <= n; i++) {
      const v = readInt();
      total += v;
      if (i & 1) odd.push(v);
      else even.push(v);
    }
    let cntOdd = 0;
    let cntEven = 0;
    for (let i = 0; i < m; i++) {
      const x = readInt();
      if (x & 1) cntOdd++;
      else cntEven++;
    }
    let marked = 0;
    if (cntOdd > 0) {
      odd.sort((a, b) => b - a);
      marked += odd[0];
      const lim = Math.min(cntOdd, odd.length);
      for (let i = 1; i < lim; i++) {
        if (odd[i] > 0) marked += odd[i];
        else break;
      }
    }
    if (cntEven > 0) {
      even.sort((a, b) => b - a);
      marked += even[0];
      const lim = Math.min(cntEven, even.length);
      for (let i = 1; i < lim; i++) {
        if (even[i] > 0) marked += even[i];
        else break;
      }
    }
    print(total - marked);
  }
}

solve();
printAll();
