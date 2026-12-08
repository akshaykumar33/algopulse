const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const g = Array.from({ length: n }, () => new Int32Array(n));
  let cur = 1;
  for (let s = 0; s <= 2 * (n - 1); s++) {
    const rStart = Math.max(0, s - (n - 1));
    const rEnd = Math.min(n - 1, s);
    for (let r = rStart; r <= rEnd; r++) g[r][s - r] = cur++;
  }
  for (let r = 0; r < n; r++) out.push(g[r].join(' '));
}
console.log(out.join('\n'));
