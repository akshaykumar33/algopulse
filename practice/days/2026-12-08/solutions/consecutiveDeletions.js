const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const k = +data[ptr++];
  const a = new Uint8Array(n);
  let tot = 0;
  for (let i = 0; i < n; i++) {
    a[i] = +data[ptr++];
    tot += a[i];
  }
  let cur = 0;
  for (let i = 0; i < k; i++) cur += a[i];
  let mn = cur;
  for (let i = k; i < n; i++) {
    cur += a[i] - a[i - k];
    if (cur < mn) mn = cur;
  }
  const ans = (tot - mn) + (mn * (mn + 1)) / 2;
  out.push(ans);
}
console.log(out.join('\n'));
