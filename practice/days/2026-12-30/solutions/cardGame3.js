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
    const a = new Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    let suff = 0;
    let ans = 0;
    for (let i = n - 1; i >= 0; i--) {
      const cand = i % 2 === 0 ? suff + a[i] : suff;
      if (cand > ans) ans = cand;
      if (a[i] > 0) suff += a[i];
    }
    print(ans);
  }
}

solve();
printAll();
