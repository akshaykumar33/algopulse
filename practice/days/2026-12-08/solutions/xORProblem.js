const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  let bits = 0;
  let tmp = n;
  while (tmp > 0) { bits++; tmp >>= 1; }
  const m = 1 << bits;
  const p = new Int32Array(2 * m);
  let pi = 0;
  p[pi++] = 0;
  for (let i = 1; i < m; i++) {
    const g = i ^ (i >> 1);
    p[pi++] = g;
    p[pi++] = g;
  }
  p[pi++] = 0;
  const k = 2 * m - 1;
  const a = new Int32Array(k);
  for (let i = 0; i < k; i++) a[i] = p[i] ^ p[i + 1];
  out.push(String(k), a.join(' '));
}
console.log(out.join('\n'));
