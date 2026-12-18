const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/short.js');
for (let it = 0; it < 40; it++) {
  const cases = [];
  for (let i = 0; i < 5; i++) { const n = Math.floor(Math.random() * 40); cases.push([n, n + 1 + Math.floor(Math.random() * 300)]); }
  const exp = cases.map(([n, k]) => { let c = 0; for (let a = n + 1; a < k; a++) for (let b = n + 1; b < k; b++) if ((a * b - n) % ((a - n) * (b - n)) === 0) c++; return c; });
  const got = execSync(`node "${sol}"`, { input: '5\n' + cases.map(x => x.join(' ')).join('\n') }).toString().trim();
  if (got !== exp.join('\n')) { console.log('MISMATCH', cases, exp, got); process.exit(1); }
}
console.log('ok');
