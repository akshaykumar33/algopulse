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
    const m = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    const b = readInt();
    let prev = -Infinity;
    let ok = true;
    for (let i = 0; i < n; i++) {
      const v1 = a[i];
      const v2 = b - a[i];
      const lo = v1 < v2 ? v1 : v2;
      const hi = v1 < v2 ? v2 : v1;
      if (lo >= prev) {
        prev = lo;
      } else if (hi >= prev) {
        prev = hi;
      } else {
        ok = false;
        break;
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
