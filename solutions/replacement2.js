'use strict';
const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const readInt = () => parseInt(input[idx++], 10);
const readStr = () => input[idx++];
const out = [];
function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const s = readStr();
    const r = readStr();
    let c0 = 0;
    let c1 = 0;
    for (let i = 0; i < n; i++) {
      if (s.charCodeAt(i) === 48) c0++;
      else c1++;
    }
    let ok = true;
    for (let i = 0; i < n - 1; i++) {
      if (c0 === 0 || c1 === 0) {
        ok = false;
        break;
      }
      if (r.charCodeAt(i) === 48) c1--;
      else c0--;
    }
    out.push(ok ? 'YES' : 'NO');
  }
}
solve();
console.log(out.join('\n'));
