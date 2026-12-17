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
    const p = new Int32Array(n);
    const b = new Int32Array(n);
    let maxIdx = 0;
    for (let i = 0; i < n; i++) {
      p[i] = nextInt();
      if (p[i] === n) maxIdx = i;
    }
    for (let i = 0; i < n; i++) b[i] = nextInt();
    let ans = 0;
    for (let i = 0; i < n; i++) if (b[i] === 1) ans++;
    function processSide(start, end, step) {
      let i = start;
      let prevB = -1;
      while (i !== end) {
        if (b[i] === 1) {
          prevB = p[i];
          i += step;
          continue;
        }
        let blkMax = 0;
        while (i !== end && b[i] === 0) {
          if (p[i] > blkMax) blkMax = p[i];
          i += step;
        }
        const nextB = i !== end ? p[i] : -1;
        const borderMax = Math.max(prevB, nextB);
        if (blkMax > borderMax) ans++;
      }
    }
    processSide(maxIdx - 1, -1, -1);
    processSide(maxIdx + 1, n, 1);
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();
