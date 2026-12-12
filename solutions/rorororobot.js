const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens[0] === '') return;
  const n = readInt();
  const m = readInt();
  const seg = new Int32Array(2 * m);
  for (let i = 0; i < m; i++) {
    seg[m + i] = readInt();
  }
  for (let i = m - 1; i > 0; i--) {
    const a = seg[i << 1];
    const b = seg[(i << 1) | 1];
    seg[i] = a > b ? a : b;
  }
  const q = readInt();
  for (let i = 0; i < q; i++) {
    const xs = readInt();
    const ys = readInt();
    const xf = readInt();
    const yf = readInt();
    const k = readInt();
    if (Math.abs(xs - xf) % k !== 0 || Math.abs(ys - yf) % k !== 0) {
      print('NO');
      continue;
    }
    const xMax = xs + Math.floor((n - xs) / k) * k;
    let l = (ys < yf ? ys : yf) - 1 + m;
    let r = (ys > yf ? ys : yf) + m;
    let mx = 0;
    while (l < r) {
      if (l & 1) {
        if (seg[l] > mx) mx = seg[l];
        l++;
      }
      if (r & 1) {
        r--;
        if (seg[r] > mx) mx = seg[r];
      }
      l >>= 1;
      r >>= 1;
    }
    print(mx < xMax ? 'YES' : 'NO');
  }
}

solve();
printAll();
