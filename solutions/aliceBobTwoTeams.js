const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const p = new Float64Array(n);
  for (let i = 0; i < n; i++) p[i] = parseInt(toks[ptr++], 10);
  const s = toks[ptr++];
  let base = 0;
  for (let i = 0; i < n; i++) if (s[i] === 'B') base += p[i];
  let best = base;
  let cur = base;
  for (let i = 0; i < n; i++) {
    cur += s[i] === 'A' ? p[i] : -p[i];
    if (cur > best) best = cur;
  }
  cur = base;
  for (let i = n - 1; i >= 0; i--) {
    cur += s[i] === 'A' ? p[i] : -p[i];
    if (cur > best) best = cur;
  }
  console.log(best);
}

solve();
