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
    const x = readInt();
    const c = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      const a = readInt();
      c[i] = Math.ceil(a / x);
    }
    c.sort();
    let ans = 0;
    for (let i = 0; i < n - 1; i++) {
      const need = c[i] - i - 1;
      if (need > ans) ans = need;
    }
    out.push(ans);
  }
}
solve();
console.log(out.join('\n'));
