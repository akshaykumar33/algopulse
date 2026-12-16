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
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    let a = 0, b = 0, c = 0;
    for (let i = 1; i <= n; i++) {
      const v = nextInt();
      const w1 = v !== i;
      const w2 = v !== n - i + 1;
      if (w1 && w2) c++;
      else if (w1) a++;
      else if (w2) b++;
    }
    if (a + c <= b) out.push('First');
    else if (b + c < a) out.push('Second');
    else out.push('Tie');
  }
  console.log(out.join('\n'));
}

solve();
