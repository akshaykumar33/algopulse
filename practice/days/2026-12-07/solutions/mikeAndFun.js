const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const n = +data[ptr++];
const m = +data[ptr++];
const q = +data[ptr++];
const g = new Uint8Array(n * m);
const rowBest = new Int32Array(n);
function calcRow(r) {
  let cur = 0, mx = 0;
  const base = r * m;
  for (let c = 0; c < m; c++) {
    if (g[base + c] === 1) {
      cur++;
      if (cur > mx) mx = cur;
    } else cur = 0;
  }
  rowBest[r] = mx;
}
for (let r = 0; r < n; r++) {
  const base = r * m;
  for (let c = 0; c < m; c++) g[base + c] = +data[ptr++];
  calcRow(r);
}
const out = new Array(q);
for (let k = 0; k < q; k++) {
  const r = +data[ptr++] - 1;
  const c = +data[ptr++] - 1;
  g[r * m + c] ^= 1;
  calcRow(r);
  let mx = 0;
  for (let i = 0; i < n; i++) if (rowBest[i] > mx) mx = rowBest[i];
  out[k] = mx;
}
console.log(out.join('\n'));
