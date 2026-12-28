'use strict';
const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let p = 0;
const len = data.length;
const readInt = () => {
  while (p < len && data.charCodeAt(p) <= 32) p++;
  let neg = false;
  if (data.charCodeAt(p) === 45) { neg = true; p++; }
  let res = 0;
  while (p < len && data.charCodeAt(p) > 32) {
    res = res * 10 + (data.charCodeAt(p++) - 48);
  }
  return neg ? -res : res;
};
const out = [];
function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const pref = new Float64Array(n);
    let ok = true;
    let s = 0;
    for (let i = 0; i < n; i++) {
      s += readInt();
      pref[i] = s;
      if (s < 0) ok = false;
    }
    if (!ok) {
      out.push(-1);
      continue;
    }
    const tmp = new Float64Array(n);
    let inv = 0;
    for (let w = 1; w < n; w <<= 1) {
      for (let l = 0; l < n; l += w << 1) {
        const m = Math.min(l + w, n);
        const r = Math.min(l + (w << 1), n);
        let i = l;
        let j = m;
        let k = l;
        while (i < m && j < r) {
          if (pref[i] <= pref[j]) {
            tmp[k++] = pref[i++];
          } else {
            inv += m - i;
            tmp[k++] = pref[j++];
          }
        }
        while (i < m) tmp[k++] = pref[i++];
        while (j < r) tmp[k++] = pref[j++];
      }
      for (let i = 0; i < n; i++) pref[i] = tmp[i];
    }
    out.push(inv);
  }
}
solve();
console.log(out.join('\n'));
