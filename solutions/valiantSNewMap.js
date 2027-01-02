const fs = require('fs');
const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

const readInt = () => {
  while (pos < len && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < len && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num;
};

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function check(grid, n, m, l, prev, cur) {
  for (let j = 0; j <= m; j++) prev[j] = 0;
  for (let i = 0; i < n; i++) {
    cur[0] = 0;
    const base = i * m;
    for (let j = 1; j <= m; j++) {
      if (grid[base + j - 1] >= l) {
        let mn = prev[j];
        if (cur[j - 1] < mn) mn = cur[j - 1];
        if (prev[j - 1] < mn) mn = prev[j - 1];
        const v = mn + 1;
        if (v >= l) return true;
        cur[j] = v;
      } else {
        cur[j] = 0;
      }
    }
    const tmp = prev;
    prev = cur;
    cur = tmp;
  }
  return false;
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const grid = new Int32Array(n * m);
    for (let i = 0; i < n * m; i++) grid[i] = readInt();
    const prev = new Int32Array(m + 1);
    const cur = new Int32Array(m + 1);
    let lo = 1;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (check(grid, n, m, mid, prev, cur)) lo = mid;
      else hi = mid - 1;
    }
    print(lo);
  }
}

solve();
printAll();
