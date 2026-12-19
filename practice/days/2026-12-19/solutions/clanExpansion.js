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
    const n = nextInt();
    const posMap = new Map();
    for (let i = 0; i < n; i++) {
      const c = nextInt();
      if (!posMap.has(c)) posMap.set(c, []);
      posMap.get(c).push(i);
    }
    let bestClan = -1, bestTime = 1e9;
    for (const [clan, list] of posMap) {
      let mx = Math.max(list[0], n - 1 - list[list.length - 1]);
      for (let i = 1; i < list.length; i++) {
        const d = (list[i] - list[i - 1]) >> 1;
        if (d > mx) mx = d;
      }
      if (mx < bestTime || (mx === bestTime && clan < bestClan)) {
        bestTime = mx;
        bestClan = clan;
      }
    }
    out.push(bestClan + ' ' + bestTime);
  }
  console.log(out.join('\n'));
}
solve();

