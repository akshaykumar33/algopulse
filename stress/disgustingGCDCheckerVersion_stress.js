const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/disgustingGCDCheckerVersion.js');
const g = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const T = 3000; let inp = T + '\n'; const tc = [];
for (let t = 0; t < T; t++) {
  const a = 2 + Math.floor(Math.random() * (Math.random() < .5 ? 50 : 3000)), b = a + Math.floor(Math.random() * 60);
  tc.push([a, b]); inp += a + ' ' + b + '\n';
}
const tok = execSync(`node "${sol}"`, { input: inp }).toString().trim().split(/\s+/).map(Number);
let p = 0, ok = true;
for (const [a, b] of tc) {
  const d = new Array(b - a + 1).fill(Infinity); d[0] = 0;
  for (let i = 0; i <= b - a; i++) for (let j = i + 1; j <= b - a; j++) if (g(a + i, a + j) === 1) d[j] = Math.min(d[j], d[i] + 1);
  const k = tok[p++]; let cur = a;
  for (let i = 0; i < k; i++) { const x = tok[p++]; if (x < 1 || g(cur, x) !== 1) ok = false; cur += x; }
  if (k !== d[b - a] || cur !== b) { ok = false; console.log('bad', a, b, k, d[b - a]); break; }
}
console.log(ok ? 'ok' : 'FAIL');
