const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const n = +data[ptr++];
const k = +data[ptr++];
const a = new Int32Array(n);
for (let i = 0; i < n; i++) a[i] = +data[ptr++];
const lFix = Math.max(0, n - k - 1);
const rFix = Math.min(n - 1, k);
if (k < n - 1) {
  if (lFix > rFix) {
    a.sort();
  } else {
    const m = n - (rFix - lFix + 1);
    const mov = new Int32Array(m);
    let p = 0;
    for (let i = 0; i < lFix; i++) mov[p++] = a[i];
    for (let i = rFix + 1; i < n; i++) mov[p++] = a[i];
    mov.sort();
    p = 0;
    for (let i = 0; i < lFix; i++) a[i] = mov[p++];
    for (let i = rFix + 1; i < n; i++) a[i] = mov[p++];
  }
}
const out = new Array(n);
for (let i = 0; i < n; i++) out[i] = a[i];
console.log(out.join(' '));
