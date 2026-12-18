const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/targetInfection.js');
const T = 2000; let inp = T + '\n'; const tests = [];
for (let t = 0; t < T; t++) {
  const n = 1 + Math.floor(Math.random() * 4), m = 1 + Math.floor(Math.random() * 8), k = Math.floor(Math.random() * (m + 1));
  const iv = []; let p = 1 + Math.floor(Math.random() * 3);
  for (let i = 0; i < n; i++) { const a = p, b = a + Math.floor(Math.random() * 4); iv.push([a, b]); p = b + 2 + Math.floor(Math.random() * 3); }
  inp += `${n} ${m} ${k}\n` + iv.map(x => x.join(' ')).join('\n') + '\n';
  tests.push([m, k, iv]);
}
const got = execSync(`node "${sol}"`, { input: inp }).toString().trim().split('\n').map(Number);
const inf = (x, iv) => iv.some(([a, b]) => a <= x && x <= b);
const f = (s, m, iv) => { let c = 0; for (let x = s; x < s + m; x++) if (inf(x, iv)) c++; return c; };
let ok = true;
tests.forEach(([m, k, iv], i) => {
  let exists = false; for (let s = 1; s <= 60; s++) if (f(s, m, iv) === k) exists = true;
  const g = got[i];
  if (g === -1 ? exists : !(g >= 1 && f(g, m, iv) === k)) { ok = false; console.log('bad', m, k, JSON.stringify(iv), g); }
});
console.log(ok ? 'ok' : 'FAIL');
