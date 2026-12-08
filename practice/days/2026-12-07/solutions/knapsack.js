const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const W = BigInt(data[ptr++]);
  const half = (W + 1n) >> 1n;
  let single = -1;
  let sum = 0n;
  const pick = [];
  for (let i = 1; i <= n; i++) {
    const w = BigInt(data[ptr++]);
    if (single !== -1) continue;
    if (w > W) continue;
    if (w >= half) {
      single = i;
    } else if (sum < half) {
      sum += w;
      pick.push(i);
    }
  }
  if (single !== -1) {
    out.push('1', String(single));
  } else if (sum >= half) {
    out.push(String(pick.length), pick.join(' '));
  } else {
    out.push('-1');
  }
}
console.log(out.join('\n'));
