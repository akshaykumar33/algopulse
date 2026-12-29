const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const m = readInt();
    const a = new Float64Array(n);
    const b = new Float64Array(m);
    for (let i = 0; i < n; i++) a[i] = readInt();
    for (let i = 0; i < m; i++) b[i] = readInt();
    a.sort();
    b.sort();
    const prefA = new Float64Array(n + 1);
    const prefB = new Float64Array(m + 1);
    for (let i = 0; i < n; i++) prefA[i + 1] = prefA[i] + a[i];
    for (let i = 0; i < m; i++) prefB[i + 1] = prefB[i] + b[i];
    let ans = 0;
    for (let k = 0; k <= n; k++) {
      const leftDiff = (prefB[m] - prefB[m - k]) - prefA[k];
      const rightDiff = (prefA[n] - prefA[k]) - prefB[n - k];
      const cur = leftDiff + rightDiff;
      if (cur > ans) ans = cur;
    }
    print(ans);
  }
}

solve();
printAll();
