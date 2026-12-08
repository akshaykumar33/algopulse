const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const p = Math.abs(parseInt(toks[ptr++], 10));
    const q = Math.abs(parseInt(toks[ptr++], 10));
    const s = toks[ptr++];
    let cx = 0;
    let axis = 0;
    for (let i = 0; i < n; i++) {
      if (s[i] === '0') axis ^= 1;
      if (axis === 0) cx++;
    }
    const cy = n - cx;
    const ok1 = p <= cx && ((cx - p) & 1) === 0 && q <= cy && ((cy - q) & 1) === 0;
    const ok2 = p <= cy && ((cy - p) & 1) === 0 && q <= cx && ((cx - q) & 1) === 0;
    out.push(ok1 || ok2 ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
