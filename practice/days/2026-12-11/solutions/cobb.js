const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

function solve() {
  const t = readInt();
  const out = new Array(t);
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const k = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      a[i] = readInt();
    }
    const start = Math.max(0, n - 2 * k - 1);
    let ans = -1e18;
    for (let i = start; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const val = (i + 1) * (j + 1) - k * (a[i] | a[j]);
        if (val > ans) ans = val;
      }
    }
    out[tc] = ans;
  }
  console.log(out.join('\n'));
}

solve();
