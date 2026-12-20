const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

const out = [];

function solve() {
  const T = Number(tokens[idx++]);
  for (let t = 0; t < T; t++) {
    const n = Number(tokens[idx++]);
    const a = new Int32Array(n);
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = Number(tokens[idx++]);
    for (let i = 0; i < n; i++) b[i] = Number(tokens[idx++]);
    let prefMax = 0;
    let ok = true;
    for (let i = 0; i < n; i++) {
      if (b[i] < a[i]) {
        ok = false;
        break;
      }
      if (b[i] > a[i] && a[i] <= prefMax) {
        ok = false;
        break;
      }
      if (a[i] > prefMax) prefMax = a[i];
    }
    out.push(ok ? 'Yes' : 'No');
  }
}

solve();
console.log(out.join('\n'));
