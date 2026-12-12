const fs = require('fs');
const buf = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len && buf.charCodeAt(pos) > 32) {
    res = res * 10 + (buf.charCodeAt(pos) - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = nextInt();
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    const mid = (n + 1) >> 1;
    const perm = new Int32Array(n);
    let idx = 0;
    for (let v = 1; v <= n; v++) {
      if (v !== mid) perm[idx++] = v;
    }
    perm[idx] = mid;
    for (let i = 0; i < n; i++) {
      const row = new Int32Array(n);
      for (let j = 0; j < n; j++) {
        row[j] = perm[(i + j) % n];
      }
      print(row.join(' '));
    }
  }
}

solve();
printAll();
