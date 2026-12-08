const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  let base = 0;
  for (let i = 1; i <= n; i++) base ^= i;
  const B = 20;
  const bVec = new Int32Array(B);
  const bMask = new Int32Array(B);
  const reps = [];
  for (let i = 1; i <= n; i++) {
    let v = i ^ (i << 1);
    let m = 0;
    for (let b = B - 1; b >= 0; b--) {
      if ((v >> b) & 1) {
        if (bVec[b] === 0) {
          bVec[b] = v;
          bMask[b] = m | (1 << reps.length);
          reps.push(i);
          break;
        }
        v ^= bVec[b];
        m ^= bMask[b];
      }
    }
    if (reps.length === B) break;
  }
  let cur = base;
  let mask = 0;
  for (let b = B - 1; b >= 0; b--) {
    if (((cur >> b) & 1) === 0 && bVec[b] !== 0) {
      cur ^= bVec[b];
      mask ^= bMask[b];
    }
  }
  const d = new Uint8Array(n);
  for (let j = 0; j < reps.length; j++) {
    if ((mask >> j) & 1) d[reps[j] - 1] = 1;
  }
  out.push(d.join(' '));
}
console.log(out.join('\n'));
