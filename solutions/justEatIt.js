const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const t = +data[ptr++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = +data[ptr++];
    const arr = new Int32Array(n);
    for (let i = 0; i < n; i++) arr[i] = +data[ptr++];
    let ok = true;
    let sum = 0;
    for (let i = 0; i < n - 1; i++) {
      sum += arr[i];
      if (sum <= 0) {
        ok = false;
        break;
      }
    }
    if (ok) {
      sum = 0;
      for (let i = n - 1; i > 0; i--) {
        sum += arr[i];
        if (sum <= 0) {
          ok = false;
          break;
        }
      }
    }
    out.push(ok ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
