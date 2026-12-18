const { execSync } = require('child_process');
const D = require('path').join(__dirname, '../practice/days/2026-12-18/solutions/');
const ns = []; for (let n = 1; n <= 60; n++) ns.push(n); ns.push(1999, 2001);
const o = execSync(`node "${D}penchickAndBBQBuns.js"`, { input: ns.length + '\n' + ns.join('\n') }).toString().trim().split('\n');
let ok = true;
ns.forEach((n, i) => {
  if (o[i] === '-1') { if (n % 2 === 0 || n >= 27) ok = false; return; }
  const a = o[i].split(' ').map(Number); if (a.length !== n) ok = false;
  const pos = {}; a.forEach((v, j) => (pos[v] = pos[v] || []).push(j));
  for (const p of Object.values(pos)) { if (p.length < 2) ok = false; for (let x = 0; x < p.length; x++) for (let y = x + 1; y < p.length; y++) { const d = p[y] - p[x]; if (Math.round(Math.sqrt(d)) ** 2 !== d) ok = false; } }
});
console.log('penchickAndBBQBuns', ok ? 'ok' : 'FAIL');
let inp = '', T = 500; const arrs = [];
for (let t = 0; t < T; t++) { const n = 1 + Math.floor(Math.random() * 8); const a = Array.from({ length: n }, () => Math.floor(Math.random() * 10)); arrs.push(a); inp += n + '\n' + a.join(' ') + '\n'; }
const tok = execSync(`node "${D}parityShuffleSorting.js"`, { input: T + '\n' + inp }).toString().trim().split(/\s+/).map(Number);
let p = 0, good = true;
for (const a0 of arrs) { const a = a0.slice(); const m = tok[p++]; if (m > a.length) good = false; for (let i = 0; i < m; i++) { const l = tok[p++] - 1, r = tok[p++] - 1; if (!(l < r)) good = false; if ((a[l] + a[r]) % 2) a[r] = a[l]; else a[l] = a[r]; } for (let i = 1; i < a.length; i++) if (a[i] < a[i - 1]) good = false; }
console.log('parityShuffleSorting', good ? 'ok' : 'FAIL');
