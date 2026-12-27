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
    const n = readInt();
    const d = readIntArray();
    const loArr = new Int32Array(n);
    const hiArr = new Int32Array(n);
    let lo = 0;
    let hi = 0;
    let ok = true;
    for (let i = 0; i < n; i++) {
      const [l, r] = readIntArray();
      if (!ok) continue;
      let nlo = lo;
      let nhi = hi;
      if (d[i] === 1) {
        nlo = lo + 1;
        nhi = hi + 1;
      } else if (d[i] === -1) {
        nhi = hi + 1;
      }
      lo = nlo > l ? nlo : l;
      hi = nhi < r ? nhi : r;
      if (lo > hi) {
        ok = false;
        continue;
      }
      loArr[i] = lo;
      hiArr[i] = hi;
    }
    if (!ok) {
      print('-1');
      continue;
    }
    let h = loArr[n - 1];
    for (let i = n - 1; i >= 0; i--) {
      const plo = i === 0 ? 0 : loArr[i - 1];
      const phi = i === 0 ? 0 : hiArr[i - 1];
      if (d[i] === -1) {
        if (h >= plo && h <= phi) {
          d[i] = 0;
        } else {
          d[i] = 1;
          h--;
        }
      } else {
        h -= d[i];
      }
    }
    print(d.join(' '));
  }
}

solve();
printAll();
