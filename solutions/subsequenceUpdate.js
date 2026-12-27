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
    const l = readInt() - 1;
    const r = readInt() - 1;
    const len = r - l + 1;
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();

    const left = a.subarray(0, r + 1).slice();
    left.sort();
    let s1 = 0;
    for (let i = 0; i < len; i++) s1 += left[i];

    const right = a.subarray(l, n).slice();
    right.sort();
    let s2 = 0;
    for (let i = 0; i < len; i++) s2 += right[i];

    print(s1 < s2 ? s1 : s2);
  }
}

solve();
printAll();
