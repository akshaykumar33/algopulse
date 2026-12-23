const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = Number(data[ptr++]);
const out = [];

for (let tc = 0; tc < t; tc++) {
  const n = BigInt(data[ptr++]);
  const k = BigInt(data[ptr++]);
  const total = n * (2n * k + n - 1n);
  let lo = 1n;
  let hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1n;
    const twicePref = mid * (2n * k + mid - 1n);
    if (twicePref * 2n >= total) hi = mid;
    else lo = mid + 1n;
  }
  const d1 = lo * (2n * k + lo - 1n) * 2n - total;
  let ans = d1 < 0n ? -d1 : d1;
  if (lo > 1n) {
    const prev = lo - 1n;
    const d2 = prev * (2n * k + prev - 1n) * 2n - total;
    const a2 = d2 < 0n ? -d2 : d2;
    if (a2 < ans) ans = a2;
  }
  out.push((ans >> 1n).toString());
}

console.log(out.join('\n'));
