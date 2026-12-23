const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = Number(data[ptr++]);
const out = [];

for (let tc = 0; tc < t; tc++) {
  const n = Number(data[ptr++]);
  const k = Number(data[ptr++]);
  const a = new Float64Array(n);
  let mx = 0;
  for (let i = 0; i < n; i++) {
    const v = Number(data[ptr++]);
    a[i] = v;
    if (v > mx) mx = v;
  }
  const mod = 2 * k;
  const diff = new Int32Array(mod + 2);
  for (let i = 0; i < n; i++) {
    const d = (mx - a[i]) % mod;
    if (d < k) {
      diff[0]++;
      diff[k - d]--;
      diff[mod - d]++;
      diff[mod]--;
    } else {
      diff[mod - d]++;
      diff[mod + k - d]--;
    }
  }
  let cur = 0;
  let ans = -1;
  for (let x = 0; x < mod; x++) {
    cur += diff[x];
    if (cur === n) {
      ans = mx + x;
      break;
    }
  }
  out.push(ans);
}

console.log(out.join('\n'));
