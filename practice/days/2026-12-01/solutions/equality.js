const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!tokens[0]) return;
  const n = parseInt(tokens[ptr++], 10);
  const q = parseInt(tokens[ptr++], 10);
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let i = 0; i < q; i++) {
    const l = parseInt(tokens[ptr++], 10);
    const r = parseInt(tokens[ptr++], 10);
    const f = a[l - 1] < a[l];
    const b = a[r - 2] < a[r - 1];
    out.push(f !== b ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
