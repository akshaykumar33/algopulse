const fs = require('fs');
const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(data[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Float64Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    if (n < 2) {
      print(0);
      continue;
    }
    a.sort();
    const m = n - 1;
    const ord = new Int32Array(m);
    const L = new Float64Array(m);
    const R = new Float64Array(m);
    for (let i = 0; i < m; i++) {
      ord[i] = i;
      L[i] = a[i + 1] - a[i] + 1;
      R[i] = a[i + 1] + a[i] - 1;
    }
    ord.sort((x, y) => L[x] - L[y]);
    let curL = L[ord[0]];
    let curR = R[ord[0]];
    let ans = 0;
    for (let i = 1; i < m; i++) {
      const k = ord[i];
      if (L[k] <= curR + 1) {
        if (R[k] > curR) curR = R[k];
      } else {
        ans += curR - curL + 1;
        curL = L[k];
        curR = R[k];
      }
    }
    ans += curR - curL + 1;
    print(ans);
  }
}

solve();
printAll();
