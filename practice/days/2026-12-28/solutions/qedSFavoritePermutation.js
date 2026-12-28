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
    const q = readInt();
    const need = new Uint8Array(n - 1);
    let mx = 0;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      if (v > mx) mx = v;
      if (i < n - 1 && mx > i + 1) need[i] = 1;
    }
    const str = readStr();
    const s = new Uint8Array(n);
    for (let i = 0; i < n; i++) s[i] = str.charCodeAt(i) === 76 ? 0 : 1;
    let bad = 0;
    for (let i = 0; i < n - 1; i++) {
      if (need[i] && s[i] === 0 && s[i + 1] === 1) bad++;
    }
    for (let qi = 0; qi < q; qi++) {
      const pos = readInt() - 1;
      if (pos > 0 && need[pos - 1] && s[pos - 1] === 0 && s[pos] === 1) bad--;
      if (pos < n - 1 && need[pos] && s[pos] === 0 && s[pos + 1] === 1) bad--;
      s[pos] ^= 1;
      if (pos > 0 && need[pos - 1] && s[pos - 1] === 0 && s[pos] === 1) bad++;
      if (pos < n - 1 && need[pos] && s[pos] === 0 && s[pos + 1] === 1) bad++;
      out.push(bad === 0 ? 'YES' : 'NO');
    }
  }
}
solve();
console.log(out.join('\n'));
