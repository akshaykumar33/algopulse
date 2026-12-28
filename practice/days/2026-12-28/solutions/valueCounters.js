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
    const ans = new Int32Array(n);
    const used = new Uint8Array(n);
    let ok = true;
    for (let x = 1; x <= n; x++) {
      const b = readInt();
      const pos = (n - x) + b;
      if (pos < 0 || pos >= n || used[pos]) {
        ok = false;
      } else {
        used[pos] = 1;
        ans[pos] = x;
      }
    }
    out.push(ok ? ans.join(' ') : '-1');
  }
}
solve();
console.log(out.join('\n'));
