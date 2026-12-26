const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim();
const tokens = data.length ? data.split(/\s+/) : [];
let ptr = 0;
const nextInt = () => Number(tokens[ptr++]);

const out = [];
const print = (v) => out.push(v);

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const xs = new Int32Array(n);
    const ys = new Int32Array(n);
    let minX = 1e9 + 1;
    let maxX = -1e9 - 1;
    let minY = 1e9 + 1;
    let maxY = -1e9 - 1;
    let minXIdx = 0;
    let maxXIdx = 0;
    for (let i = 0; i < n; i++) {
      const x = nextInt();
      const y = nextInt();
      xs[i] = x;
      ys[i] = y;
      if (x < minX) { minX = x; minXIdx = i; }
      if (x > maxX) { maxX = x; maxXIdx = i; }
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    let found = false;
    for (let i = 0; i < n; i++) {
      const x = xs[i];
      const y = ys[i];
      if (x === minX && y === minY) { print(`1\n${i + 1} NE`); found = true; break; }
      if (x === minX && y === maxY) { print(`1\n${i + 1} SE`); found = true; break; }
      if (x === maxX && y === minY) { print(`1\n${i + 1} NW`); found = true; break; }
      if (x === maxX && y === maxY) { print(`1\n${i + 1} SW`); found = true; break; }
    }
    if (!found) {
      if (ys[minXIdx] <= ys[maxXIdx]) {
        print(`2\n${minXIdx + 1} NE\n${maxXIdx + 1} SW`);
      } else {
        print(`2\n${minXIdx + 1} SE\n${maxXIdx + 1} NW`);
      }
    }
  }
}

solve();
console.log(out.join('\n'));
