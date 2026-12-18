const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/reversePartition.js');
const T = 300; let inp = T + '\n'; const exp = [];
function parts(n, m) { if (m === 1) return [[n]]; const r = []; for (let x = 1; x <= n - m + 1; x++) for (const p of parts(n - x, m - 1)) r.push([x, ...p]); return r; }
for (let t = 0; t < T; t++) {
  const n = 1 + Math.floor(Math.random() * 7), m = 1 + Math.floor(Math.random() * n), q = 1 + Math.floor(Math.random() * 4);
  const a = Array.from({ length: n }, () => Math.floor(Math.random() * 3) - 1);
  inp += `${n} ${m} ${q}\n${a.join(' ')}\n`;
  for (let j = 0; j < q; j++) {
    const i = 1 + Math.floor(Math.random() * n), v = Math.floor(Math.random() * 5) - 2;
    inp += `${i} ${v}\n`;
    const b = a.slice(); b[i - 1] += v; const e = b.slice().reverse();
    let c = 0;
    for (const p of parts(n, m)) { let x = 0, ok = true; for (const len of p) { let s1 = 0, s2 = 0; for (let k = x; k < x + len; k++) { s1 += b[k]; s2 += e[k]; } if (s1 !== s2) ok = false; x += len; } if (ok) c++; }
    exp.push(c);
  }
}
const got = execSync(`node "${sol}"`, { input: inp }).toString().trim();
console.log(got === exp.join('\n') ? 'ok' : 'MISMATCH');
