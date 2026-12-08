const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const q = +data[ptr++];
const out = [];
for (let tc = 0; tc < q; tc++) {
  const n = +data[ptr++];
  const l = +data[ptr++];
  const r = +data[ptr++];
  if (n <= r) {
    out.push(l <= n ? n : l);
    continue;
  }
  const lim = Math.floor(Math.sqrt(n));
  let bestB = l;
  let bestSum = Infinity;
  const hiB = Math.min(r, lim);
  for (let b = l; b <= hiB; b++) {
    let x = n;
    let s = 0;
    while (x > 0) {
      s += x % b;
      x = Math.floor(x / b);
    }
    if (s < bestSum) {
      bestSum = s;
      bestB = b;
      if (bestSum === 1) break;
    }
  }
  if (bestSum > 1 && r > lim) {
    const lowLarge = Math.max(l, lim + 1);
    const maxQ = Math.floor(n / lowLarge);
    for (let qq = 1; qq <= maxQ; qq++) {
      const b = Math.min(r, Math.floor(n / qq));
      if (b < lowLarge) continue;
      const s = qq + (n - qq * b);
      if (s < bestSum) {
        bestSum = s;
        bestB = b;
      }
    }
  }
  out.push(bestB);
}
console.log(out.join('\n'));
