const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const MOD = 1000000;
const p = +data[ptr++];
const q = +data[ptr++];
const a = new Array(p);
for (let i = 0; i < p; i++) a[i] = +data[ptr++];
for (let i = 0; i < q; i++) ptr++;
const d = new Array(q);
for (let i = 0; i < q; i++) d[i] = +data[ptr++];
const x = new Int32Array(20);
for (let i = 0; i < 10; i++) x[i] = ((+data[ptr++] % MOD) + MOD) % MOD;
const h = new Int32Array(20);
for (let t = p; t < 10; t++) {
  let v = x[t];
  for (let i = 0; i < p; i++) v -= a[i] * x[t - 1 - i];
  h[t] = ((v % MOD) + MOD) % MOD;
}
let poly = [1];
for (let i = 0; i < q; i++) {
  const next = new Array(poly.length + 1).fill(0);
  const di = d[i];
  for (let j = 0; j < poly.length; j++) {
    next[j] = (next[j] + poly[j]) % MOD;
    next[j + 1] = ((next[j + 1] - poly[j] * di) % MOD + MOD) % MOD;
  }
  poly = next;
}
for (let t = 10; t < 20; t++) {
  let hv = 0;
  for (let j = 1; j <= q; j++) {
    hv = (hv - poly[j] * h[t - j]) % MOD;
  }
  h[t] = (hv + MOD) % MOD;
  let xv = h[t];
  for (let i = 0; i < p; i++) xv += a[i] * x[t - 1 - i];
  x[t] = ((xv % MOD) + MOD) % MOD;
}
const out = [];
for (let t = 10; t < 20; t++) out.push(x[t]);
console.log(out.join(' '));
