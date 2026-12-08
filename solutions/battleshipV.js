const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
function factorize(n) {
  const pf = [];
  let x = n;
  for (let p = 2; p * p <= x; p++) {
    if (x % p === 0) {
      pf.push(p);
      while (x % p === 0) x = Math.floor(x / p);
    }
  }
  if (x > 1) pf.push(x);
  return pf;
}
function countRange(l, r, pf) {
  if (l > r) return 0;
  const k = pf.length;
  const lim = 1 << k;
  let res = 0;
  for (let mask = 0; mask < lim; mask++) {
    let prod = 1;
    let bits = 0;
    let over = false;
    for (let i = 0; i < k; i++) {
      if ((mask >> i) & 1) {
        prod *= pf[i];
        bits++;
        if (prod > r) { over = true; break; }
      }
    }
    if (over) continue;
    const cnt = Math.floor(r / prod) - Math.floor((l - 1) / prod);
    if (bits & 1) res -= cnt;
    else res += cnt;
  }
  return res;
}
for (let tc = 0; tc < t; tc++) {
  const y = Math.abs(+data[ptr++]);
  const x1 = +data[ptr++];
  const x2 = +data[ptr++];
  if (y === 1) {
    out.push(x2 - x1 + 1);
    continue;
  }
  const pf = factorize(y);
  let ans = 0;
  const posL = x1 > 1 ? x1 : 1;
  if (posL <= x2) ans += countRange(posL, x2, pf);
  const negL = -x2 > 1 ? -x2 : 1;
  const negR = -x1;
  if (negL <= negR) ans += countRange(negL, negR, pf);
  out.push(ans);
}
console.log(out.join('\n'));
