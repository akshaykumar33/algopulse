const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const x = +data[ptr++];
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = +data[ptr++];
  function ok(k) {
    let extra = 0;
    let prevIso = -2000000005;
    for (let i = 0; i < n; i++) {
      const leftBad = i === 0 || (a[i] - a[i - 1]) > k;
      const rightBad = i === n - 1 || (a[i + 1] - a[i]) > k;
      if (leftBad && rightBad) {
        if (a[i] - prevIso <= 2 * k) {
          prevIso = -2000000005;
        } else {
          extra++;
          prevIso = a[i];
          if (extra > x) return false;
        }
      } else {
        prevIso = -2000000005;
      }
    }
    return extra <= x;
  }
  let lo = 1, hi = a[n - 1] - a[0] + 1, ans = hi;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (ok(mid)) {
      ans = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  out.push(ans);
}
console.log(out.join('\n'));
