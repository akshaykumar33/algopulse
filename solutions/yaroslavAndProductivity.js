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
    const n = nextInt(), m = nextInt();
    const pref = new Float64Array(n + 1);
    for (let i = 1; i <= n; i++) pref[i] = pref[i - 1] + nextInt();
    const bSet = new Set();
    for (let i = 0; i < m; i++) bSet.add(nextInt());
    const bs = Array.from(bSet).sort((x, y) => x - y);
    let ans = 0, prev = 0;
    for (let i = 0; i < bs.length; i++) {
      const cur = bs[i];
      ans += Math.abs(pref[cur] - pref[prev]);
      prev = cur;
    }
    ans += pref[n] - pref[prev];
    out.push(ans);
  }
  console.log(out.join('\n'));
}
solve();

