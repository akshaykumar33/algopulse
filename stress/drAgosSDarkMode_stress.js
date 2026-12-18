const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/drAgosSDarkMode.js');
function f(s) { let c = [0, 0, 0], tot = 0; for (const ch of s) { const b = +ch; const d = [0, 0, 0]; for (let v = 0; v < 3; v++) d[(2 * v + b) % 3] += c[v]; d[b]++; c = d; tot += c[0]; } return tot; }
const T = (x) => x * (x + 1) / 2;
function exact(n) {
  let best = T(n);
  for (let i = 0; i < n; i++) best = Math.min(best, T(i) + T(n - 1 - i));
  const ones = [];
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const a = i, b = j - i - 1, c = n - 1 - j;
    best = Math.min(best, T(a) + T(b) + T(c) + (b % 2 === 0 ? (a + 1) * (c + 1) : 0));
    for (let k = j + 1; k < n; k++) {
      const c2 = k - j - 1, d = n - 1 - k;
      let r = T(a) + T(b) + T(c2) + T(d);
      if (b % 2 === 0) r += (a + 1) * (c2 + 1);
      if (c2 % 2 === 0) r += (b + 1) * (d + 1);
      if (b % 2 === 1 && c2 % 2 === 1) r += (a + 1) * (d + 1);
      best = Math.min(best, r);
    }
  }
  return best;
}
for (let n = 1; n <= 14; n++) { let g = Infinity; for (let m = 0; m < 1 << n; m++) g = Math.min(g, f(m.toString(2).padStart(n, '0'))); if (g !== exact(n)) { console.log('formula/global mismatch', n); process.exit(1); } }
const ns = []; for (let n = 1; n <= 260; n++) ns.push(n);
const got = execSync(`node "${sol}"`, { input: ns.length + '\n' + ns.join('\n') }).toString().trim().split('\n');
let ok = true;
ns.forEach((n, i) => { const s = got[i]; if (s.length !== n || (s.match(/1/g) || []).length > 3 || f(s) !== exact(n)) { ok = false; console.log('bad', n, f(s), exact(n)); } });
console.log(ok ? 'ok' : 'FAIL');
