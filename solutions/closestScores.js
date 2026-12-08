const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const n = +data[ptr++];
const a = new Int32Array(n);
for (let i = 0; i < n; i++) a[i] = +data[ptr++];
a.sort();
let ans = a[1] - a[0];
for (let i = 2; i < n; i++) {
  const d = a[i] - a[i - 1];
  if (d < ans) ans = d;
}
console.log(ans);
