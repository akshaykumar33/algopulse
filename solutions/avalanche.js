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
    const k = readInt();
    const pref = new Uint8Array(n + 1);
    let xr = 0;
    for (let i = 1; i <= n; i++) {
      const a = readInt();
      const l = i - 1 - k;
      const sub = pref[i - 1] ^ (l > 0 ? pref[l] : 0);
      const g = sub ^ 1;
      pref[i] = pref[i - 1] ^ g;
      if (a & 1) xr ^= g;
    }
    out.push(xr ? 'Alice' : 'Bob');
  }
}
solve();
console.log(out.join('\n'));
