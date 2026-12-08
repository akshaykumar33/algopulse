const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function digitSum(x) {
  let s = 0;
  while (x > 0) {
    s += x % 10;
    x = Math.floor(x / 10);
  }
  return s;
}

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = Number(toks[ptr++]);
    const d = Number(toks[ptr++]);
    const q = [n, 0];
    const seen = new Set([n]);
    let bestVal = n;
    let bestSteps = 0;
    for (let h = 0; h < q.length; h += 2) {
      const val = q[h];
      const steps = q[h + 1];
      if (val < bestVal) {
        bestVal = val;
        bestSteps = steps;
      }
      if (steps >= 16) continue;
      const ds = digitSum(val);
      if (!seen.has(ds)) {
        seen.add(ds);
        q.push(ds, steps + 1);
      }
      const nxt = val + d;
      if (!seen.has(nxt)) {
        seen.add(nxt);
        q.push(nxt, steps + 1);
      }
    }
    out.push(bestVal + ' ' + bestSteps);
  }
  console.log(out.join('\n'));
}

solve();
