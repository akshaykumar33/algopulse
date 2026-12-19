'use strict';
const fs = require('fs');
function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let sign = 1;
    if (pos < len && buf[pos] === 45) { sign = -1; pos++; }
    let v = 0;
    while (pos < len && buf[pos] > 32) v = v * 10 + (buf[pos++] - 48);
    return v * sign;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const w = nextInt(), h = nextInt(), a = nextInt(), b = nextInt();
    const x1 = nextInt(), y1 = nextInt(), x2 = nextInt(), y2 = nextInt();
    const dx = Math.abs(x1 - x2);
    const dy = Math.abs(y1 - y2);
    if (dx === 0) out.push(dy % b === 0 ? 'Yes' : 'No');
    else if (dy === 0) out.push(dx % a === 0 ? 'Yes' : 'No');
    else out.push(dx % a === 0 || dy % b === 0 ? 'Yes' : 'No');
  }
  console.log(out.join('\n'));
}
solve();

