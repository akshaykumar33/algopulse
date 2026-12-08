const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = +data[ptr++];
  let mxGap = 0;
  for (let i = 0; i < n - 1; i++) {
    const g = Math.abs(a[i] - a[i + 1]);
    if (g > mxGap) mxGap = g;
  }
  function can(G) {
    let b0 = -1, b1 = -1, bc = 0;
    for (let i = 0; i < n - 1; i++) {
      if (Math.abs(a[i] - a[i + 1]) > G) {
        if (bc === 0) b0 = i;
        else if (bc === 1) b1 = i;
        else return false;
        bc++;
      }
    }
    if (bc === 0) return true;
    if (bc === 2) {
      const l = b0 + 1, r = b1;
      for (let k = l; k < r; k++) {
        if (2 * Math.abs(a[k] - a[k + 1]) > G) return false;
      }
      if (Math.abs(a[l - 1] - 2 * a[r]) > G) return false;
      if (Math.abs(2 * a[l] - a[r + 1]) > G) return false;
      return true;
    }
    const p = b0;
    for (let l = p; l >= 0; l--) {
      if (l < p && 2 * Math.abs(a[l] - a[l + 1]) > G) break;
      const okL = l === 0 || Math.abs(a[l - 1] - 2 * a[p]) <= G;
      const okR = Math.abs(2 * a[l] - a[p + 1]) <= G;
      if (okL && okR) return true;
    }
    for (let r = p + 1; r < n; r++) {
      if (r > p + 1 && 2 * Math.abs(a[r - 1] - a[r]) > G) break;
      const okL = Math.abs(a[p] - 2 * a[r]) <= G;
      const okR = r === n - 1 || Math.abs(2 * a[p + 1] - a[r + 1]) <= G;
      if (okL && okR) return true;
    }
    return false;
  }
  let lo = 0, hi = mxGap, ans = mxGap;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    if (can(mid)) {
      ans = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  out.push(ans);
}
console.log(out.join('\n'));
