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
    const b = new Float64Array(n);
    let sumB = 0;
    for (let i = 0; i < n; i++) {
      b[i] = nextInt();
      sumB += b[i];
    }
    const denom = (n * (n + 1)) / 2;
    if (sumB % denom !== 0) {
      out.push('NO');
      continue;
    }
    const s = sumB / denom;
    const a = new Array(n);
    let ok = true;
    for (let i = 0; i < n; i++) {
      const prev = b[(i - 1 + n) % n];
      const num = s - (b[i] - prev);
      if (num <= 0 || num % n !== 0) {
        ok = false;
        break;
      }
      a[i] = num / n;
    }
    if (!ok) out.push('NO');
    else {
      out.push('YES');
      out.push(a.join(' '));
    }
  }
  console.log(out.join('\n'));
}

solve();
