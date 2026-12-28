const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8');
let pos = 0;
const len = data.length;

function readInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const q = readInt();
    const d1 = new Float64Array(n + 2);
    const d0 = new Float64Array(n + 2);
    for (let i = 0; i < q; i++) {
      const l = readInt();
      const r = readInt();
      const c = l - 1;
      d1[l] += 1;
      d1[r + 1] -= 1;
      d0[l] -= c;
      d0[r + 1] += c;
    }
    const res = new Array(n);
    let s1 = 0;
    let s0 = 0;
    for (let i = 1; i <= n; i++) {
      s1 += d1[i];
      s0 += d0[i];
      res[i - 1] = s1 * i + s0;
    }
    print(res.join(' '));
  }
}

solve();
printAll();
