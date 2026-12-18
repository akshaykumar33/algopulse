const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/antiProductive.js');
const T = 800; let inp = T + '\n'; const exp = [];
for (let t = 0; t < T; t++) {
  const n = 2 + Math.floor(Math.random() * 3), l = 1 + Math.floor(Math.random() * 40);
  const a = Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 12));
  inp += `${n} ${l}\n${a.join(' ')}\n`;
  let best = Infinity;
  const rec = (i, b, c) => {
    if (c >= best) return;
    if (i === n) { for (let x = 0; x < n; x++) for (let y = x + 1; y < n; y++) if (b[x] * b[y] >= l) return; best = c; return; }
    for (let v = a[i]; v >= 0; v--) { b[i] = v; rec(i + 1, b, c + a[i] - v); }
  };
  rec(0, [], 0); exp.push(best);
}
const got = execSync(`node "${sol}"`, { input: inp }).toString().trim();
console.log(got === exp.join('\n') ? 'ok' : 'MISMATCH');
