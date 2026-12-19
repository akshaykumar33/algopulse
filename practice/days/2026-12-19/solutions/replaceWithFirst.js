'use strict';
const fs = require('fs');
function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const m = parseInt(tokens[ptr++], 10);
    const s = tokens[ptr++];
    const t = tokens[ptr++];
    if (s === t) { out.push('0'); continue; }
    if (s[0] !== t[0]) { out.push('-1'); continue; }
    let p = 0;
    while (p < n && p < m && s[p] === t[p]) p++;
    let q = 0;
    while (q < n - p && q < m - p && s[n - 1 - q] === t[m - 1 - q]) q++;
    out.push(p + q >= Math.min(n, m) ? '1' : '2');
  }
  console.log(out.join('\n'));
}
solve();

