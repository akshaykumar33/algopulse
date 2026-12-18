const { execSync } = require('child_process');
const path = require('path');
const sol = path.join(__dirname, '../practice/days/2026-12-18/solutions/anotherDeliCeilousProblem.js');
for (let it = 0; it < 30; it++) {
  const n = 1 + Math.floor(Math.random() * 50), q = 1 + Math.floor(Math.random() * 50);
  const mx = Math.random() < .5 ? 20 : 100000;
  const a = Array.from({ length: n }, () => 1 + Math.floor(Math.random() * mx));
  let inp = `${n} ${q}\n${a.join(' ')}\n`, exp = [];
  for (let i = 0; i < q; i++) {
    const x = 1 + Math.floor(Math.random() * (Math.random() < .5 ? 30 : 100000));
    let l = 1 + Math.floor(Math.random() * n), r = 1 + Math.floor(Math.random() * n);
    if (l > r) [l, r] = [r, l];
    inp += `${x} ${l} ${r}\n`;
    let s = 0; for (let j = l - 1; j < r; j++) s += Math.ceil(x / a[j]);
    exp.push(s);
  }
  const got = execSync(`node "${sol}"`, { input: inp }).toString().trim();
  if (got !== exp.join('\n')) { console.log('MISMATCH', inp); process.exit(1); }
}
console.log('ok');
