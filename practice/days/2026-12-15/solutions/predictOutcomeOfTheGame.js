'use strict';

const fs = require('fs');

function solve() {
  const buf = fs.readFileSync(0);
  let pos = 0;
  const len = buf.length;
  function nextInt() {
    while (pos < len && buf[pos] <= 32) pos++;
    let v = 0;
    while (pos < len && buf[pos] > 32) {
      v = v * 10 + (buf[pos++] - 48);
    }
    return v;
  }
  while (pos < len && buf[pos] <= 32) pos++;
  if (pos >= len) return;
  const t = nextInt();
  const out = [];
  const signs = [1, -1];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const k = nextInt();
    const d1 = nextInt();
    const d2 = nextInt();
    if (n % 3 !== 0) {
      out.push('no');
      continue;
    }
    const w = n / 3;
    let ok = false;
    for (let i = 0; i < 2 && !ok; i++) {
      for (let j = 0; j < 2 && !ok; j++) {
        const s1 = signs[i];
        const s2 = signs[j];
        const num = k - s1 * d1 - s2 * d2;
        if (num >= 0 && num % 3 === 0) {
          const w2 = num / 3;
          const w1 = w2 + s1 * d1;
          const w3 = w2 + s2 * d2;
          if (w1 >= 0 && w3 >= 0 && w1 <= w && w2 <= w && w3 <= w) {
            ok = true;
          }
        }
      }
    }
    out.push(ok ? 'yes' : 'no');
  }
  console.log(out.join('\n'));
}

solve();
