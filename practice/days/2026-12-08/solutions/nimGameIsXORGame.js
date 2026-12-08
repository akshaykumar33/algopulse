const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const MOD = 998244353;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const a = new Int32Array(n);
  let xr = 0;
  for (let i = 0; i < n; i++) {
    const v = +data[ptr++];
    a[i] = v;
    xr ^= v;
  }
  if (n === 1) {
    out.push(0);
    continue;
  }
  if (xr === 0) {
    out.push(1);
    continue;
  }
  let ans = 0;
  for (let i = 0; i < n; i++) {
    if ((xr ^ a[i]) < a[i]) ans++;
  }
  out.push(ans % MOD);
}
console.log(out.join('\n'));
