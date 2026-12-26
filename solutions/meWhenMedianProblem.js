const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    for (let i = 0; i < n; i++) b[i] = readInt();

    let lo = 1;
    let hi = 2 * n;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      let c0 = 0;
      let c2 = 0;
      let prevZero = false;
      for (let i = 0; i < n; i++) {
        const s = (a[i] >= mid ? 1 : 0) + (b[i] >= mid ? 1 : 0);
        if (s === 1) continue;
        if (s === 0) {
          if (!prevZero) {
            c0++;
            prevZero = true;
          }
        } else {
          c2++;
          prevZero = false;
        }
      }
      if (c2 > c0) lo = mid;
      else hi = mid - 1;
    }
    print(lo);
  }
}

solve();
printAll();
