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
    const m = nextInt();
    const d = nextInt();
    const s = new Int32Array(m + 2);
    s[0] = 1 - d;
    for (let i = 1; i <= m; i++) s[i] = nextInt();
    s[m + 1] = n + 1;
    let total = 0;
    for (let i = 1; i <= m + 1; i++) {
      total += Math.floor((s[i] - s[i - 1] - 1) / d);
    }
    total += m;
    let best = 2e9, ways = 0;
    for (let i = 1; i <= m; i++) {
      const rem = total - 1 - Math.floor((s[i] - s[i - 1] - 1) / d) - Math.floor((s[i + 1] - s[i] - 1) / d) + Math.floor((s[i + 1] - s[i - 1] - 1) / d);
      if (rem < best) { best = rem; ways = 1; }
      else if (rem === best) ways++;
    }
    out.push(best + ' ' + ways);
  }
  console.log(out.join('\n'));
}
solve();
