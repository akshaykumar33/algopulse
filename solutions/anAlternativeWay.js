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
    const a = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) a[i] = readInt();
    let p = 0;
    let q = 0;
    let ok = true;
    for (let i = 1; i <= n; i++) {
      const b = readInt();
      const d = b - a[i];
      const c = (i & 1) === 1 ? d : -d;
      if ((i & 1) === 1) {
        p = c + q;
        if (p < 0) ok = false;
      } else {
        q = p - c;
        if (q < 0) ok = false;
      }
    }
    print(ok ? 'YES' : 'NO');
  }
}

solve();
printAll();
