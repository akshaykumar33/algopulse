const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/floorOfMEXHardVersion.js');
const arr = (S, n) => { const r = []; for (let k = 1; k <= n; k++) { const v = new Set(S.map(y => Math.floor(y / k))); let m = 0; while (v.has(m)) m++; r.push(m); } return r.join(' '); };
let inp = '', exp = [], T = 0;
for (let n = 1; n <= 9; n++) for (let mask = 0; mask < 1 << n; mask += Math.max(1, Math.floor((1 << n) / 40))) {
  const S = []; for (let i = 0; i < n; i++) if (mask >> i & 1) S.push(i);
  const a = arr(S, n); let c = 0;
  for (let m2 = 0; m2 < 1 << n; m2++) { const B = []; for (let i = 0; i < n; i++) if (m2 >> i & 1) B.push(i); if (arr(B, n) === a) c++; }
  inp += n + '\n' + a + '\n'; exp.push(c); T++;
}
const got = execSync(`node "${sol}"`, { input: T + '\n' + inp }).toString().trim();
console.log(got === exp.join('\n') ? 'ok' : 'MISMATCH');
