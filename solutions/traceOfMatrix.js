const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const diag = new Int32Array(2 * n);
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      diag[r - c + n] += +data[ptr++];
    }
  }
  let best = 0;
  for (let i = 0; i < 2 * n; i++) {
    if (diag[i] > best) best = diag[i];
  }
  out.push(best);
}
console.log(out.join('\n'));
