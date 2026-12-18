const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/balancedSubsets.js');
const T = 400; let inp = T + '\n'; const exp = [];
for (let t = 0; t < T; t++) {
  const n = 1 + Math.floor(Math.random() * 10);
  const s = new Set(); while (s.size < n) s.add(1 + Math.floor(Math.random() * 3 * n));
  const a = [...s].sort((x, y) => x - y);
  inp += n + '\n' + a.join(' ') + '\n';
  let c = 0;
  for (let mask = 1; mask < 1 << n; mask++) {
    const S = new Set(a.filter((_, i) => mask >> i & 1));
    let uns = 0;
    for (const x of S) { const k = [x + 1, x + 2, x + 3].filter(y => S.has(y)).length; if (k !== 2) uns++; }
    if (uns <= 2) c++;
  }
  exp.push(c);
}
const got = execSync(`node "${sol}"`, { input: inp }).toString().trim();
console.log(got === exp.join('\n') ? 'ok' : 'MISMATCH');
