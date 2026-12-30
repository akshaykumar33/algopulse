const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let inputIndex = 0;

const readInt = () => parseInt(input[inputIndex++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const a = readInt() - 1;
    const b = readInt() - 1;
    const xs = new Array(n);
    const ys = new Array(n);
    for (let i = 0; i < n; i++) {
      xs[i] = readInt();
      ys[i] = readInt();
    }
    const direct = Math.abs(xs[a] - xs[b]) + Math.abs(ys[a] - ys[b]);
    if (k === 0) {
      print(direct);
      continue;
    }
    let minA = Infinity;
    let minB = Infinity;
    for (let i = 0; i < k; i++) {
      const da = Math.abs(xs[a] - xs[i]) + Math.abs(ys[a] - ys[i]);
      const db = Math.abs(xs[b] - xs[i]) + Math.abs(ys[b] - ys[i]);
      if (da < minA) minA = da;
      if (db < minB) minB = db;
    }
    const via = minA + minB;
    print(direct < via ? direct : via);
  }
}

solve();
printAll();
