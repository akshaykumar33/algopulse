const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = +data[ptr++];
  a.sort();
  let m = n;
  let ans = 0;
  while (m >= 4) {
    const opt1 = 2 * a[0] + a[m - 1] + a[m - 2];
    const opt2 = a[0] + 2 * a[1] + a[m - 1];
    ans += opt1 < opt2 ? opt1 : opt2;
    m -= 2;
  }
  if (m === 3) ans += a[0] + a[1] + a[2];
  else if (m === 2) ans += a[1];
  else if (m === 1) ans += a[0];
  out.push(ans);
}
console.log(out.join('\n'));
