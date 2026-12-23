const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = Number(data[ptr++]);
const out = [];

for (let tc = 0; tc < t; tc++) {
  const n = Number(data[ptr++]);
  const a = new Int8Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[ptr++]);
  let r1 = 0;
  let r2 = 0;
  let pos = 0;
  let neg = 0;
  for (let i = 0; i < n; i++) {
    const b = Number(data[ptr++]);
    if (a[i] > b) r1 += a[i];
    else if (b > a[i]) r2 += b;
    else if (a[i] === 1) pos++;
    else if (a[i] === -1) neg++;
  }
  let lo = r1 < r2 ? r1 : r2;
  let hi = r1 > r2 ? r1 : r2;
  if (pos <= hi - lo) {
    lo += pos;
  } else {
    pos -= hi - lo;
    const base = hi;
    lo = base + Math.floor(pos / 2);
    hi = base + Math.ceil(pos / 2);
  }
  if (neg <= hi - lo) {
    hi -= neg;
  } else {
    neg -= hi - lo;
    const base = lo;
    lo = base - Math.ceil(neg / 2);
    hi = base - Math.floor(neg / 2);
  }
  out.push(lo < hi ? lo : hi);
}

console.log(out.join('\n'));
