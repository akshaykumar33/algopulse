const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/worldWar2.js');
const cases = [];
for (let n = 1; n <= 8; n++) for (let m = 1; m <= 6; m++) cases.push([n, m]);
const exp = cases.map(([n, m]) => {
  let v = new Array(m + 1).fill(1); v[0] = 0;
  for (let i = 1; i < n; i++) {
    const w = new Array(m + 1).fill(0);
    for (let j = 1; j <= m; j++) for (let k = Math.max(1, j - 1); k <= Math.min(m, j + 1); k++) {
      if (i % 2 === 1 && ((i + j) % 2) !== ((i + 1 + k) % 2)) continue;
      w[k] += v[j];
    }
    v = w;
  }
  return v.reduce((a, b) => a + b, 0);
});
let ok = true;
for (let s = 0; s < cases.length; s += 10) {
  const part = cases.slice(s, s + 10);
  const got = execSync(`node "${sol}"`, { input: part.length + '\n' + part.map(x => x.join(' ')).join('\n') }).toString().trim();
  if (got !== exp.slice(s, s + 10).join('\n')) { ok = false; console.log('MISMATCH', part); }
}
console.log(ok ? 'ok' : 'fail');
