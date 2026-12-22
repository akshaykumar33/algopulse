const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = parseInt(data[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(data[ptr++], 10);
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(data[ptr++], 10);
    for (let i = 0; i < n; i++) b[i] = parseInt(data[ptr++], 10);
    const d = a[n - 1];
    let ok = a[0] === 0 && b[n - 1] === 0 && d === b[0] && d > 0;
    if (ok) {
      for (let i = 1; i < n - 1; i++) {
        const ai = a[i];
        const bi = b[i];
        if (ai <= 0 || bi <= 0 || ai + bi < d || ai + d < bi || bi + d < ai) {
          ok = false;
          break;
        }
      }
    }
    out.push(ok ? 'Yes' : 'No');
  }
  console.log(out.join('\n'));
}

solve();
