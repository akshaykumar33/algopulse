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
    const s = readStr();
    const n = s.length;
    const arr = new Uint8Array(n);
    for (let i = 0; i < n; i++) arr[i] = s.charCodeAt(i) - 48;
    const isGood = (i) =>
      i >= 0 && i + 3 < n && arr[i] === 1 && arr[i + 1] === 1 && arr[i + 2] === 0 && arr[i + 3] === 0;
    let cnt = 0;
    for (let i = 0; i + 3 < n; i++) if (isGood(i)) cnt++;
    const q = readInt();
    for (let qi = 0; qi < q; qi++) {
      const pos = readInt() - 1;
      const v = readInt();
      if (arr[pos] !== v) {
        const l = Math.max(0, pos - 3);
        const r = Math.min(n - 4, pos);
        for (let i = l; i <= r; i++) if (isGood(i)) cnt--;
        arr[pos] = v;
        for (let i = l; i <= r; i++) if (isGood(i)) cnt++;
      }
      out.push(cnt > 0 ? 'YES' : 'NO');
    }
  }
}
solve();
console.log(out.join('\n'));
