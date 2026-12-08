const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const s = toks[ptr++];
  const n = s.length;
  const px = new Int32Array(n + 1);
  const py = new Int32Array(n + 1);
  const pz = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    px[i + 1] = px[i] + (s[i] === 'x' ? 1 : 0);
    py[i + 1] = py[i] + (s[i] === 'y' ? 1 : 0);
    pz[i + 1] = pz[i] + (s[i] === 'z' ? 1 : 0);
  }
  const m = parseInt(toks[ptr++], 10);
  const out = [];
  for (let i = 0; i < m; i++) {
    const l = parseInt(toks[ptr++], 10);
    const r = parseInt(toks[ptr++], 10);
    if (r - l + 1 < 3) {
      out.push('YES');
      continue;
    }
    const cx = px[r] - px[l - 1];
    const cy = py[r] - py[l - 1];
    const cz = pz[r] - pz[l - 1];
    const mx = Math.max(cx, cy, cz);
    const mn = Math.min(cx, cy, cz);
    out.push(mx - mn <= 1 ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
