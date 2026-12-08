const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const s = data[ptr++];
  let c0 = 0, c1 = 0, c25 = 0;
  for (let i = 0; i < n; i++) {
    const ch = s[i];
    if (ch === '0') c0++;
    else if (ch === '1') c1++;
    else if (ch <= '5') c25++;
  }
  let lo = 0, hi = Math.floor(n / 4), ans = 0;
  while (lo <= hi) {
    const k = (lo + hi) >> 1;
    const a = c0 < k ? c0 : k;
    const b = k - a;
    if (c1 >= 2 * b && (c0 + c1 + c25 + a) >= 3 * k) {
      ans = k;
      lo = k + 1;
    } else {
      hi = k - 1;
    }
  }
  out.push(ans);
}
console.log(out.join('\n'));
