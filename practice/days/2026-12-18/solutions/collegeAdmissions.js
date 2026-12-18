'use strict';
const fs = require('fs');
function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const T = nextInt();
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = nextInt(), m = nextInt();
    const cRank = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) cRank[i] = nextInt();
    const sRank = new Int32Array(m + 1);
    for (let i = 1; i <= m; i++) sRank[i] = nextInt();
    const prefs = Array.from({ length: m + 1 }, () => []);
    for (let i = 1; i <= m; i++) {
      const k = nextInt();
      const arr = prefs[i];
      for (let j = 0; j < k; j++) arr.push(nextInt());
      arr.sort((a, b) => cRank[a] - cRank[b]);
    }
    const order = Array.from({ length: m }, (_, i) => i + 1);
    order.sort((a, b) => sRank[a] - sRank[b]);
    const taken = new Uint8Array(n + 1);
    let chefCollege = 0;
    for (const s of order) {
      for (const c of prefs[s]) {
        if (!taken[c]) {
          taken[c] = 1;
          if (s === 1) chefCollege = c;
          break;
        }
      }
    }
    out.push(chefCollege);
  }
  console.log(out.join('\n'));
}
solve();

