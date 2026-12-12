const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const m = readInt();
    const a = new Int32Array(n);
    const b = new Int32Array(m);
    for (let i = 0; i < n; i++) a[i] = readInt();
    for (let i = 0; i < m; i++) b[i] = readInt();
    b.sort((x, y) => y - x);

    const res = new Int32Array(n + m);
    let ia = 0;
    let ib = 0;
    let ir = 0;
    while (ia < n && ib < m) {
      if (b[ib] >= a[ia]) {
        res[ir++] = b[ib++];
      } else {
        res[ir++] = a[ia++];
      }
    }
    while (ia < n) res[ir++] = a[ia++];
    while (ib < m) res[ir++] = b[ib++];
    print(res.join(' '));
  }
}

solve();
printAll();
