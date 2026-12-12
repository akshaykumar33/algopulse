const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function ok3(x, y, z) {
  return !((x <= y && y <= z) || (x >= y && y >= z));
}

function solve() {
  if (tokens[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    let ans = n + (n >= 2 ? n - 1 : 0);
    for (let i = 0; i <= n - 3; i++) {
      if (ok3(a[i], a[i + 1], a[i + 2])) ans++;
    }
    for (let i = 0; i <= n - 4; i++) {
      if (
        ok3(a[i], a[i + 1], a[i + 2]) &&
        ok3(a[i], a[i + 1], a[i + 3]) &&
        ok3(a[i], a[i + 2], a[i + 3]) &&
        ok3(a[i + 1], a[i + 2], a[i + 3])
      ) {
        ans++;
      }
    }
    print(ans);
  }
}

solve();
printAll();
