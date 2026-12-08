const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
function modPow(a, e, m) {
  let res = 1;
  a %= m;
  while (e > 0) {
    if (e & 1) res = (res * a) % m;
    a = (a * a) % m;
    e >>>= 1;
  }
  return res;
}
function sqrtMod(n, p) {
  if (n === 0) return 0;
  if (p === 2) return n;
  if (modPow(n, (p - 1) >>> 1, p) !== 1) return -1;
  if ((p & 3) === 3) return modPow(n, (p + 1) >>> 2, p);
  let q = p - 1;
  let s = 0;
  while ((q & 1) === 0) { q >>>= 1; s++; }
  let z = 2;
  while (modPow(z, (p - 1) >>> 1, p) === 1) z++;
  let m = s;
  let c = modPow(z, q, p);
  let t = modPow(n, q, p);
  let r = modPow(n, (q + 1) >>> 1, p);
  while (t !== 1) {
    let i = 1;
    let tt = (t * t) % p;
    while (tt !== 1) { tt = (tt * tt) % p; i++; }
    let b = c;
    for (let j = 0; j < m - i - 1; j++) b = (b * b) % p;
    m = i;
    c = (b * b) % p;
    t = (t * c) % p;
    r = (r * b) % p;
  }
  return r;
}
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const a = +data[ptr++];
  const b = +data[ptr++];
  const c = +data[ptr++];
  const p = +data[ptr++];
  if (p === 2) {
    const sols = [];
    for (let w = 0; w < 2; w++) {
      if ((a * w * w + b * w + c) % 2 === 0) sols.push(w);
    }
    if (sols.length === 0) out.push('0');
    else out.push(sols.length + ' ' + sols.join(' '));
    continue;
  }
  const disc = ((b * b - 4 * a * c) % p + p) % p;
  if (disc === 0) {
    const inv2a = modPow((2 * a) % p, p - 2, p);
    const w = (((p - b) % p) * inv2a) % p;
    out.push('1 ' + w);
  } else {
    const u = sqrtMod(disc, p);
    if (u === -1) {
      out.push('0');
    } else {
      const inv2a = modPow((2 * a) % p, p - 2, p);
      let w1 = (((u - b) % p + p) * inv2a) % p;
      let w2 = ((((p - u) - b) % p + p) * inv2a) % p;
      if (w1 > w2) { const tmp = w1; w1 = w2; w2 = tmp; }
      out.push('2 ' + w1 + ' ' + w2);
    }
  }
}
console.log(out.join('\n'));
