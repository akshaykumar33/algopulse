const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const a = [];
  const b = [];
  for (let i = 0; i < n; i++) {
    const v = parseInt(toks[ptr++], 10);
    if (v !== 0) a.push(v);
  }
  for (let i = 0; i < n; i++) {
    const v = parseInt(toks[ptr++], 10);
    if (v !== 0) b.push(v);
  }
  const m = a.length;
  let off = 0;
  while (off < m && b[off] !== a[0]) off++;
  let ok = true;
  for (let i = 0; i < m; i++) {
    if (a[i] !== b[(i + off) % m]) {
      ok = false;
      break;
    }
  }
  console.log(ok ? 'YES' : 'NO');
}

solve();
