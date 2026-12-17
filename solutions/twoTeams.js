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
  const n = nextInt();
  const k = nextInt();
  const a = new Int32Array(n);
  const posOf = new Int32Array(n + 1);
  const prev = new Int32Array(n);
  const next = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    a[i] = nextInt();
    posOf[a[i]] = i;
    prev[i] = i - 1;
    next[i] = i + 1 < n ? i + 1 : -1;
  }
  const team = new Int8Array(n);
  let curTeam = 1;
  for (let v = n; v >= 1; v--) {
    const idx = posOf[v];
    if (team[idx] !== 0) continue;
    team[idx] = curTeam;
    let l = prev[idx];
    for (let s = 0; s < k && l !== -1; s++) { team[l] = curTeam; l = prev[l]; }
    let r = next[idx];
    for (let s = 0; s < k && r !== -1; s++) { team[r] = curTeam; r = next[r]; }
    if (l !== -1) next[l] = r;
    if (r !== -1) prev[r] = l;
    curTeam = 3 - curTeam;
  }
  console.log(team.join(''));
}
solve();
