'use strict';
const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let p = 0;
const len = data.length;
const readInt = () => {
  while (p < len && data.charCodeAt(p) <= 32) p++;
  let res = 0;
  while (p < len && data.charCodeAt(p) > 32) {
    res = res * 10 + (data.charCodeAt(p++) - 48);
  }
  return res;
};
const out = [];
function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Float64Array(n);
    const pref = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) {
      a[i] = readInt();
      pref[i + 1] = pref[i] + a[i];
    }
    const total = pref[n];
    let lo = 0;
    for (let i = 0; i < n - 1; i++) {
      const s = a[i] + a[i + 1];
      if (s > lo) lo = s;
    }
    let hi = total;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      let need = 0;
      for (let i = 0; i < n; i++) {
        if (pref[i + 1] > mid || total - pref[i] > mid) {
          need += a[i];
          if (need > mid) break;
        }
      }
      if (need <= mid) hi = mid;
      else lo = mid + 1;
    }
    out.push(lo);
  }
}
solve();
console.log(out.join('\n'));
