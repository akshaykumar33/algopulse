const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function readInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let num = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    pos++;
  }
  return num;
}

function solve() {
  const T = readInt();
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const q = readInt();
    const pref = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      const v = readInt();
      pref[i] = pref[i - 1] + ((v & 1) === 0 ? 1 : 0);
    }
    for (let i = 0; i < q; i++) {
      const l = readInt();
      const r = readInt();
      const e = pref[r] - pref[l - 1];
      const o = (r - l + 1) - e;
      const ans = (e * (e - 1) * (e - 2)) / 6 + (e * o * (o - 1)) / 2;
      out.push(ans);
    }
  }
  console.log(out.join('\n'));
}

solve();
