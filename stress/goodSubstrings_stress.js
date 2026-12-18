const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/goodSubstrings.js');
const sub = (s, p) => { let j = 0; for (const c of s) if (c === p[j]) j++; return j === p.length; };
const T = 500; let inp = T + '\n'; const exp = [];
for (let t = 0; t < T; t++) {
  const n = 1 + Math.floor(Math.random() * 14); let s = '';
  for (let i = 0; i < n; i++) s += '02567'[Math.floor(Math.random() * 5)];
  inp += n + '\n' + s + '\n';
  const r = new Array(n).fill(0);
  for (let l = 0; l < n; l++) for (let e = l; e < n; e++) { const u = s.slice(l, e + 1); if (!(sub(u, '2025') && !sub(u, '2026'))) for (let i = l; i <= e; i++) r[i]++; }
  exp.push(r.join(' '));
}
const got = execSync(`node "${sol}"`, { input: inp }).toString().trim();
console.log(got === exp.join('\n') ? 'ok' : 'MISMATCH');
