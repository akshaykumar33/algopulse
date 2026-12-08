const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const n = +data[ptr++];
const out = new Array(n);
for (let i = 0; i < n; i++) {
  const x = +data[ptr++];
  if (x === 0) {
    out[i] = 0;
    continue;
  }
  let best = 15;
  for (let k = 0; k <= 15; k++) {
    const v = (x + k) & 32767;
    if (v === 0) {
      if (k < best) best = k;
    } else {
      let c = k;
      let u = v;
      while ((u & 32767) !== 0) {
        u = (u << 1) & 32767;
        c++;
      }
      if (c < best) best = c;
    }
  }
  out[i] = best;
}
console.log(out.join(' '));
