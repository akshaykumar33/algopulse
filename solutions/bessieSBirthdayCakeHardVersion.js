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
    const x = nextInt();
    let y = nextInt();
    const a = new Int32Array(x);
    for (let i = 0; i < x; i++) a[i] = nextInt();
    a.sort();
    let ans = x - 2;
    const oddGaps = [];
    let evenSpace = 0;
    for (let i = 0; i < x; i++) {
      const next = i + 1 < x ? a[i + 1] : a[0] + n;
      const g = next - a[i] - 1;
      if (g === 1) ans++;
      else if (g > 1) {
        if (g % 2 === 1) oddGaps.push(g);
        else evenSpace += g;
      }
    }
    oddGaps.sort((u, v) => u - v);
    for (let i = 0; i < oddGaps.length && y > 0; i++) {
      const need = (oddGaps[i] - 1) >> 1;
      if (y >= need) {
        y -= need;
        ans += oddGaps[i];
      } else {
        ans += 2 * y;
        y = 0;
      }
    }
    if (y > 0) {
      const take = Math.min(y, Math.floor(evenSpace / 2));
      ans += 2 * take;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
