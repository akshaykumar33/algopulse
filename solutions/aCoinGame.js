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
    const p = new Int32Array(n + 1);
    p[0] = 0;
    for (let i = 1; i <= n; i++) p[i] = nextInt();
    let x = 0;
    const gaps = new Int32Array(n);
    for (let i = 1; i <= n; i++) gaps[i - 1] = p[i] - p[i - 1] - 1;
    for (let i = n - 1; i >= 0; i -= 2) x ^= gaps[i];
    if (x === 0) {
      out.push('Johnny wins');
    } else {
      let msg = '';
      for (let i = 0; i < n; i++) {
        const parity = (n - 1 - i) & 1;
        if (parity === 0) {
          const target = gaps[i] ^ x;
          if (target < gaps[i]) {
            const move = gaps[i] - target;
            msg = 'Move ' + p[i + 1] + ' to ' + (p[i + 1] - move);
            break;
          }
        } else {
          const nextG = gaps[i + 1];
          const target = nextG ^ x;
          if (target > nextG) {
            const move = target - nextG;
            if (move <= gaps[i]) {
              msg = 'Move ' + p[i + 1] + ' to ' + (p[i + 1] - move);
              break;
            }
          }
        }
      }
      out.push('Mary wins\n' + msg);
    }
  }
  console.log(out.join('\n\n'));
}
solve();
