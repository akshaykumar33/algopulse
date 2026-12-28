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
    if (s[0] === '1' || s[n - 1] === '1' || s.indexOf('11') !== -1) out.push('YES');
    else out.push('NO');
  }
}
solve();
console.log(out.join('\n'));
