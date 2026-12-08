const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

function solve() {
  if (!toks[0]) return;
  const k = parseInt(toks[0], 10);
  const a = parseInt(toks[1], 10);
  const b = parseInt(toks[2], 10);
  const s = toks[3];
  const n = s.length;
  if (n < k * a || n > k * b) {
    console.log('No solution');
    return;
  }
  let rem = n - k * a;
  let idx = 0;
  const out = [];
  for (let i = 0; i < k; i++) {
    const extra = Math.min(b - a, rem);
    rem -= extra;
    const take = a + extra;
    out.push(s.slice(idx, idx + take));
    idx += take;
  }
  console.log(out.join('\n'));
}

solve();
