const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/robotChampionship.js');
const ns = []; for (let n = 2; n <= 100; n++) ns.push(n);
const out = execSync(`node "${sol}"`, { input: ns.length + '\n' + ns.join('\n') }).toString().trim().split('\n');
let ok = true;
ns.forEach((n, i) => {
  const k = +out[2 * i], seq = out[2 * i + 1].split(' ').map(Number);
  if (k !== seq.length || k > 3 * n || seq.some(v => v < 2 || v > 2 * n)) { ok = false; console.log('bad format', n); return; }
  let cur = new Set();
  for (let r = 1; r <= n; r++) for (let c = 1; c <= n; c++) cur.add(r * 1000 + c);
  for (const v of seq) {
    const nx = new Set();
    for (const x of cur) {
      const r = Math.floor(x / 1000), c = x % 1000;
      if (r + c === v) continue;
      if (r < n) nx.add(x + 1000);
      if (c < n) nx.add(x + 1);
      if (r > 1 && c > 1) nx.add(x - 1001);
    }
    cur = nx;
  }
  if (cur.size) { ok = false; console.log('fail', n); }
});
console.log(ok ? 'ok' : 'FAIL');
