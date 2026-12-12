const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(tokens[ptr++], 10);
const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (tokens[0] === '') return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    if (n === 1) {
      print(9999);
      for (let a = 2; a <= 10000; a++) {
        print(a + ' ' + (a - 1));
      }
      continue;
    }
    const s = String(n);
    const d = s.length;
    const res = [];
    for (let k = 1; k <= 6; k++) {
      let str = '';
      for (let i = 0; i < k; i++) str += s[i % d];
      const val = parseInt(str, 10);
      const diff = val - k;
      if (diff > 0 && diff % (n - d) === 0) {
        const a = diff / (n - d);
        const b = a * d - k;
        if (a >= 1 && a <= 10000 && b >= 1 && b <= 10000 && b <= a * n) {
          res.push(a + ' ' + b);
        }
      }
    }
    print(res.length);
    for (let i = 0; i < res.length; i++) {
      print(res[i]);
    }
  }
}

solve();
printAll();
