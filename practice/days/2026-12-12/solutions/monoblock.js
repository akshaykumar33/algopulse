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
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = readInt();
  let ans = (n * (n + 1)) / 2;
  for (let i = 0; i + 1 < n; i++) {
    if (a[i] !== a[i + 1]) {
      ans += (i + 1) * (n - 1 - i);
    }
  }
  for (let q = 0; q < m; q++) {
    const idx = readInt() - 1;
    const x = readInt();
    if (a[idx] !== x) {
      if (idx > 0) {
        if (a[idx - 1] !== a[idx]) ans -= idx * (n - idx);
        if (a[idx - 1] !== x) ans += idx * (n - idx);
      }
      if (idx + 1 < n) {
        if (a[idx] !== a[idx + 1]) ans -= (idx + 1) * (n - 1 - idx);
        if (x !== a[idx + 1]) ans += (idx + 1) * (n - 1 - idx);
      }
      a[idx] = x;
    }
    print(ans);
  }
}

solve();
printAll();
