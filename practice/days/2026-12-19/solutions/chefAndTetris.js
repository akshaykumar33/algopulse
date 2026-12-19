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
    const b = new Float64Array(n);
    const a = new Float64Array(n);
    let sum = 0;
    for (let i = 0; i < n; i++) { b[i] = nextInt(); sum += b[i]; }
    for (let i = 0; i < n; i++) { a[i] = nextInt(); sum += a[i]; }
    if (sum % n !== 0) { out.push('-1'); continue; }
    const target = sum / n;
    const used = new Uint8Array(n);
    let ok = true;
    for (let i = 0; i < n; i++) {
      let rem = target - a[i];
      if (rem < 0) { ok = false; break; }
      const cands = [];
      for (const j of [i - 1, i, i + 1]) {
        if (j >= 0 && j < n && !used[j]) cands.push(j);
      }
      let found = -1;
      for (let mask = 0; mask < (1 << cands.length); mask++) {
        if (i > 0 && !used[i - 1] && !((mask >> cands.indexOf(i - 1)) & 1)) continue;
        if (i === n - 1 && !used[n - 1] && !((mask >> cands.indexOf(n - 1)) & 1)) continue;
        let s = 0;
        for (let k = 0; k < cands.length; k++) if ((mask >> k) & 1) s += b[cands[k]];
        if (s === rem) { found = mask; break; }
      }
      if (found === -1) { ok = false; break; }
      for (let k = 0; k < cands.length; k++) if ((found >> k) & 1) used[cands[k]] = 1;
    }
    if (ok) {
      for (let i = 0; i < n; i++) if (!used[i]) { ok = false; break; }
    }
    out.push(ok ? target : '-1');
  }
  console.log(out.join('\n'));
}
solve();
