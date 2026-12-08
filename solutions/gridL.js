const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const p = +data[ptr++];
  const q = +data[ptr++];
  const total = 2 * (p + 2 * q) + 1;
  let an = -1, am = -1;
  for (let d = 3; d * d <= total; d += 2) {
    if (total % d === 0) {
      const n = (d - 1) / 2;
      const m = (total / d - 1) / 2;
      if (q <= n * (m + 1)) {
        an = n;
        am = m;
        break;
      }
    }
  }
  if (an === -1) out.push('-1');
  else out.push(an + ' ' + am);
}
console.log(out.join('\n'));
