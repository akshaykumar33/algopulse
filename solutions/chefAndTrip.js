const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();

    if (k === 2) {
      let parity = -1;
      let ok = true;
      for (let i = 0; i < n; i++) {
        if (a[i] !== -1) {
          const p = (a[i] + i) & 1;
          if (parity === -1) parity = p;
          else if (parity !== p) {
            ok = false;
            break;
          }
        }
      }
      if (!ok) {
        print('NO');
        continue;
      }
      if (parity === -1) parity = 1;
      for (let i = 0; i < n; i++) {
        if (a[i] === -1) {
          a[i] = ((i & 1) === parity) ? 2 : 1;
        }
      }
      print('YES');
      print(a.join(' '));
    } else {
      for (let i = 0; i < n; i++) {
        if (a[i] === -1) {
          const prev = i > 0 ? a[i - 1] : 0;
          const next = i + 1 < n ? a[i + 1] : 0;
          for (let c = 1; c <= 3; c++) {
            if (c !== prev && c !== next) {
              a[i] = c;
              break;
            }
          }
        }
      }
      print('YES');
      print(a.join(' '));
    }
  }
}

solve();
printAll();
