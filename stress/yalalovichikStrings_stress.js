const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/yalalovichikStrings.js');
function isY(u) {
  const sub = new Set(); for (let i = 0; i < u.length; i++) for (let j = i + 1; j <= u.length; j++) sub.add(u.slice(i, j));
  const n = u.length;
  for (let m = 1; m < 1 << n; m++) { let x = ''; for (let i = 0; i < n; i++) if (m >> i & 1) x += u[i]; if (!sub.has(x)) return false; }
  return true;
}
const T = 300; let inp = T + '\n'; const exp = [];
for (let t = 0; t < T; t++) {
  const n = 1 + Math.floor(Math.random() * 9); let s = '';
  for (let i = 0; i < n; i++) s += 'abc'[Math.floor(Math.random() * (Math.random() < .5 ? 2 : 3))];
  inp += n + '\n' + s + '\n';
  const set = new Set(); for (let i = 0; i < n; i++) for (let j = i + 1; j <= n; j++) set.add(s.slice(i, j));
  exp.push([...set].filter(isY).length);
}
const got = execSync(`node "${sol}"`, { input: inp }).toString().trim();
console.log(got === exp.join('\n') ? 'ok' : 'MISMATCH');
